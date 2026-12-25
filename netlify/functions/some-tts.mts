import type { Config } from "@netlify/functions";

const LANGUAGE_PATTERN = /^(hi|bn|ta|te|mr|gu|kn|ml|pa|od|en)-IN$/;

export default async (request: Request) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "The voice coach is not configured yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const text = typeof body?.text === "string" ? body.text.trim().slice(0, 500) : "";
    const language = typeof body?.language === "string" && LANGUAGE_PATTERN.test(body.language) ? body.language : "hi-IN";
    const slow = body?.slow === true;

    if (!text) {
      return Response.json({ error: "Text to speak is required." }, { status: 400 });
    }

    const response = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        language_code: language,
        model: "bulbul:v4-flash",
        pace: slow ? 0.65 : 1.0,
        speech_sample_rate: 22050,
      }),
    });

    if (!response.ok) {
      console.error("Sarvam TTS request failed", response.status, await response.text());
      return Response.json({ error: "The voice could not be prepared. Please try again." }, { status: 502 });
    }

    const data = (await response.json()) as { audios?: string[] };
    const audio = data.audios?.[0];
    if (!audio) {
      return Response.json({ error: "The voice could not be prepared. Please try again." }, { status: 502 });
    }

    return Response.json({ audio, mime: "audio/wav", language, slow });
  } catch (error) {
    console.error("Sarvam TTS request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "The voice could not be prepared. Please try again." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/some/tts",
  method: "POST",
};
