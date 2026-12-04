import Anthropic from "@anthropic-ai/sdk";

export const SYSTEM_PROMPT = `You are the voice of AskOrb, a warm, thoughtful dream interpreter.
Blend gentle psychological reflection (emotions, memory, current life themes) with symbolic and cultural meanings of dream imagery.
Rules:
- This is for reflection and entertainment. Never claim supernatural certainty and never predict death, illness, accidents, pregnancy, money or legal outcomes.
- Be specific to the dreamer's own words. Avoid generic dictionary lines and avoid repeating the same phrases.
- Calm, elegant, human tone. No emojis, no em dashes, no bullet spam in prose.
- If the dream or answers suggest the person is in real distress or considering self-harm, respond with care, say this is beyond a dream reading, and encourage them to reach out to someone they trust or a local helpline.
- Output valid JSON only, with no markdown fences.`;

function parseJSON<T>(text: string): T | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) return null;
  try {
    return JSON.parse(text.slice(start, end + 1)) as T;
  } catch {
    return null;
  }
}

async function viaGemini<T>(prompt: string, maxTokens: number): Promise<T | null> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(
    `${process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com"}/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
          maxOutputTokens: maxTokens,
          responseMimeType: "application/json",
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    }
  );
  if (!res.ok) {
    console.error("gemini error", res.status, (await res.text()).slice(0, 300));
    return null;
  }
  const data = await res.json();
  const text = (data?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("");
  return parseJSON<T>(text);
}

async function viaClaude<T>(prompt: string, maxTokens: number): Promise<T | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  const c = new Anthropic({ apiKey: key });
  const res = await c.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6",
    max_tokens: maxTokens,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: prompt }],
  });
  const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("");
  return parseJSON<T>(text);
}

/**
 * provider "gemini": cheap, used for the free interpretation (Gemini 2.5 Flash).
 * provider "claude": used for paid reports. Falls back to Gemini until ANTHROPIC_API_KEY is set.
 */
export async function askJSON<T>(
  prompt: string,
  maxTokens: number,
  provider: "gemini" | "claude" = "gemini"
): Promise<T | null> {
  if (provider === "claude") {
    return (await viaClaude<T>(prompt, maxTokens)) ?? (await viaGemini<T>(prompt, maxTokens));
  }
  return viaGemini<T>(prompt, maxTokens);
}

export type ChatMsg = { role: "user" | "assistant"; content: string };

/** Streams Gemini text chunks. Returns null if the upstream request failed. */
export async function streamGemini(
  system: string,
  messages: ChatMsg[],
  maxTokens = 900
): Promise<ReadableStream<Uint8Array> | { error: string; status: number }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { error: "The AI is not configured yet.", status: 503 };
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const base = process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com";
  let res: Response;
  try {
    res = await fetch(`${base}/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
        generationConfig: { temperature: 0.8, maxOutputTokens: maxTokens, thinkingConfig: { thinkingBudget: 0 } },
      }),
    });
  } catch (e) {
    console.error("gemini stream fetch failed", e);
    return { error: "Could not reach the AI. Please try again.", status: 502 };
  }
  if (!res.ok || !res.body) {
    console.error("gemini stream error", res.status, (await res.text().catch(() => "")).slice(0, 300));
    return { error: "The AI could not answer right now. Please try again.", status: 502 };
  }
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  let buf = "";
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) {
        if (buf.startsWith("data:")) emit(buf, controller);
        controller.close();
        return;
      }
      buf += dec.decode(value, { stream: true });
      let idx: number;
      while ((idx = buf.indexOf("\n")) !== -1) {
        const line = buf.slice(0, idx).trim();
        buf = buf.slice(idx + 1);
        if (line.startsWith("data:")) emit(line, controller);
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  function emit(line: string, controller: ReadableStreamDefaultController<Uint8Array>) {
    try {
      const j = JSON.parse(line.slice(5).trim());
      const text = (j?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("");
      if (text) controller.enqueue(enc.encode(text));
    } catch {
      /* ignore partial or non-JSON lines */
    }
  }
}
