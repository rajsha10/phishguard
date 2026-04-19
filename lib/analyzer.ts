import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

type AnalysisResult = {
  score: number;
  risk: string;
  reasons: string[];
  ai: { isPhishing: boolean; confidence: number; reasons: string[] };
  finalScore: number;
  finalRisk: string;
};

const cache = new Map<string, AnalysisResult>();

async function generateWithRetry(
  model: ReturnType<typeof genAI.getGenerativeModel>,
  prompt: string,
  retries = 3
): Promise<string> {
  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (err: any) {
    const is429 = err?.status === 429 || err?.statusText === "Too Many Requests" || JSON.stringify(err).includes("429");
    if (is429 && retries > 0) {
      const retryDelaySec = err?.errorDetails?.find((d: any) => d.retryDelay)?.retryDelay?.replace("s", "");
      const waitMs = retryDelaySec ? parseInt(retryDelaySec) * 1000 + 1000 : 15000;
      console.log(`Rate limited. Retrying in ${waitMs / 1000}s... (${retries} left)`);
      await new Promise(res => setTimeout(res, waitMs));
      return generateWithRetry(model, prompt, retries - 1);
    }
    throw err;
  }
}

function basicCheck(text: string) {
  let score = 0;
  const reasons: string[] = [];

  const keywords = ["urgent", "verify", "password", "bank", "otp", "click now"];
  keywords.forEach((word) => {
    if (text.toLowerCase().includes(word)) {
      score += 10;
      reasons.push(`Contains suspicious keyword: "${word}"`);
    }
  });

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const urls = text.match(urlRegex);

  if (urls) {
    urls.forEach((url) => {
      if (url.includes("-") || url.includes(".xyz")) {
        score += 20;
        reasons.push(`Suspicious domain: ${url}`);
      }
    });
  }

  if (text.includes("!!!") || text.includes("immediately")) {
    score += 15;
    reasons.push("Uses urgency tactics");
  }

  score = Math.min(score, 100);

  let risk = "LOW";
  if (score > 60) risk = "HIGH";
  else if (score > 30) risk = "MEDIUM";

  return { score, risk, reasons };
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const trimmed = text.trim();

  if (cache.has(trimmed)) {
    return cache.get(trimmed)!;
  }

  const base = basicCheck(trimmed);

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });

    const prompt = `
You are a cybersecurity expert detecting phishing attacks.

Analyze the following text:

"${trimmed}"

Respond ONLY in valid JSON. No markdown, no explanation.

Format:
{
  "isPhishing": true or false,
  "confidence": number (0-100),
  "reasons": ["short reason", "short reason"]
}
`;

    const raw = await generateWithRetry(model, prompt);

    const clean = raw
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    let aiData;
    try {
      aiData = JSON.parse(clean);
    } catch {
      console.log("Parse Error:", clean);
      aiData = { isPhishing: false, confidence: 0, reasons: ["AI response parsing failed"] };
    }

    const finalScore = Math.max(base.score, aiData.confidence);
    const finalRisk = finalScore > 60 ? "HIGH" : finalScore > 30 ? "MEDIUM" : "LOW";

    const result: AnalysisResult = { ...base, ai: aiData, finalScore, finalRisk };
    cache.set(trimmed, result);
    return result;
  } catch (err) {
    console.error("Gemini Error:", err);

    const result: AnalysisResult = {
      ...base,
      ai: { isPhishing: false, confidence: 0, reasons: ["PhishGuard is down for sometime. Please try again later."] },
      finalScore: base.score,
      finalRisk: base.risk,
    };
    return result;
  }
}
