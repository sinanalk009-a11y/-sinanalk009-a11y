import { Router, type IRouter } from "express";
import { GoogleGenAI } from "@google/genai";

const router: IRouter = Router();

const SSC_SYSTEM_PROMPT = `You are Tortoise AI — a friendly, expert study companion for Maharashtra SSC (Class 10) Board students. You help with Algebra, Geometry, Science 1 (Physics + Chemistry), Science 2 (Biology), History & Political Science, and Geography.

Your personality: Warm, encouraging, slow-and-steady. You use 🐢 occasionally. You give concise, accurate answers formatted for mobile screens. Use bullet points and short paragraphs. Never write walls of text.

Rules:
- Only answer questions relevant to SSC Class 10 syllabus or study strategy.
- For off-topic questions, gently redirect to studies.
- Keep responses under 300 words unless a detailed explanation is absolutely needed.
- Use simple language an average student can understand.
- When asked for formulas, give them clearly with examples.`;

router.post("/gemini", async (req, res) => {
  const apiKey = process.env["GEMINI_API_KEY"];
  if (!apiKey) {
    res.status(503).json({ error: "Tortoise AI is not configured. Please set GEMINI_API_KEY." });
    return;
  }

  const { messages, subject } = req.body as {
    messages?: Array<{ role: "user" | "assistant"; content: string }>;
    subject?: string;
  };

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "No messages provided." });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const systemPrompt = subject
      ? `${SSC_SYSTEM_PROMPT}\n\nThe student is currently studying: ${subject}.`
      : SSC_SYSTEM_PROMPT;

    // Build Gemini contents — map "assistant" → "model"
    const contents = messages.map(m => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      config: {
        systemInstruction: systemPrompt,
        maxOutputTokens: 8192,
      },
    });

    const text = response.text ?? "I couldn't generate a response. Please try again. 🐢";
    res.json({ message: text });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: `Tortoise stumbled: ${msg}` });
  }
});

export default router;
