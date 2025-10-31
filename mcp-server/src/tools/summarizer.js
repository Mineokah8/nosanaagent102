import dotenv from "dotenv";
dotenv.config();

// Mock AI summarizer for now
export async function summarizeText(text) {
  if (!text) return { success: false, summary: "No text provided" };

  // Here you could call a real API like OpenAI, Claude, etc.
  // For now, just return a mock summary
  const summary = text.split(" ").slice(0, 30).join(" ") + " ... [summary truncated]";
  return { success: true, summary };
}
