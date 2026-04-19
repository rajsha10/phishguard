import { analyzeText } from "@/lib/analyzer";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

export async function POST(req: Request) {
  const { text } = await req.json();

  if (!text || typeof text !== "string" || text.trim().length < 5) {
    return new Response(JSON.stringify({ error: "Invalid input" }), { status: 400, headers: CORS_HEADERS });
  }

  const result = await analyzeText(text);

  return new Response(JSON.stringify(result), {
    headers: CORS_HEADERS,
  });
}

export function OPTIONS() {
  return new Response(null, {
    headers: CORS_HEADERS,
  });
}