import { config } from "dotenv";
config({ path: ".env.local" });

console.log("KEY LOADED:", Boolean(process.env.GEMINI_API_KEY));

async function listModels() {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined");
    }

    const url = new URL("https://generativelanguage.googleapis.com/v1beta/models");
    url.searchParams.append("key", apiKey);

    const res = await fetch(url.toString());
    const text = await res.text();

    console.log("STATUS:", res.status, res.statusText);
    console.log("RESPONSE:", text);
  } catch (err) {
    console.error("❌ List models failed:", err);
  }
}

listModels();
