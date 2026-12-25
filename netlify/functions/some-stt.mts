import type { Config } from "@netlify/functions";

const LANGUAGE_PATTERN = /^(hi|bn|ta|te|mr|gu|kn|ml|pa|od|en)-IN$/;
const MAX_AUDIO_BYTES = 6 * 1024 * 1024;

export default async (request: Request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "The voice coach is not configured yet." }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const file = form.get("audio");
    const language = form.get("language");
    const languageCode =
      typeof language === "string" && LANGUAGE_PATTERN.test(language) ? language : "hi-IN";

    if (!(file instanceof File) || file.size === 0) {
      return Response.json({ error: "A voice recording is required." }, { status: 400 });
    }
    if (file.size > MAX_AUDIO_BYTES) {
      return Response.json({ error: "That recording is too long. Please try a shorter one." }, { status: 413 });
    }

    const outbound = new FormData();
    const baseType = (file.type.split(";")[0] || "audio/webm").toLowerCase();
    const normalized = new File([await file.arrayBuffer()], "speech.webm", { type: baseType });
    outbound.set("file", normalized, "speech.webm");
    outbound.set("model", "saaras:v4");
    outbound.set("language_code", languageCode);
    outbound.set("timestamp_granularity", "word");

    const response = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}` },
      body: outbound,
    });

    if (!response.ok) {
      console.error("Sarvam STT request failed", response.status, await response.text());
      return Response.json({ error: "The recording could not be understood. Please try again." }, { status: 502 });
    }

    const data = (await response.json()) as {
      transcript?: string;
      words?: { text: string; start: number; end: number }[];
      language_code?: string | null;
    };

    return Response.json({
      transcript: data.transcript ?? "",
      words: Array.isArray(data.words)
        ? data.words
            .filter((word) => typeof word?.text === "string")
            .map((word) => ({
              text: word.text,
              start: Number.isFinite(word.start) ? word.start : null,
              end: Number.isFinite(word.end) ? word.end : null,
            }))
        : [],
      language: data.language_code ?? languageCode,
    });
  } catch (error) {
    console.error("Sarvam STT request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "The recording could not be understood. Please try again." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/some/stt",
  method: "POST",
};
