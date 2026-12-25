import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

const SESSION_COOKIE = "drift_some_session";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LANGUAGES: Record<string, string> = {
  "hi-IN": "Hindi (Devanagari script)",
  "bn-IN": "Bengali",
  "ta-IN": "Tamil",
  "te-IN": "Telugu",
  "mr-IN": "Marathi",
  "gu-IN": "Gujarati",
  "kn-IN": "Kannada",
  "ml-IN": "Malayalam",
  "pa-IN": "Punjabi",
  "od-IN": "Odia",
  "en-IN": "Indian English",
};
const TIER_LABELS = ["single words", "short phrases", "simple sentences", "everyday sentences"];
const SCRIPT_RANGES: Record<string, RegExp> = {
  "hi-IN": /[\u0900-\u097F]/,
  "mr-IN": /[\u0900-\u097F]/,
  "bn-IN": /[\u0980-\u09FF]/,
  "ta-IN": /[\u0B80-\u0BFF]/,
  "te-IN": /[\u0C00-\u0C7F]/,
  "gu-IN": /[\u0A80-\u0AFF]/,
  "kn-IN": /[\u0C80-\u0CFF]/,
  "ml-IN": /[\u0D00-\u0D7F]/,
  "pa-IN": /[\u0A00-\u0A7F]/,
  "od-IN": /[\u0B00-\u0B7F]/,
  "en-IN": /^[\x20-\x7E]*$/i,
};
const MAX_ATTEMPTS_IN_PROMPT = 3;

type Attempt = {
  itemId: string;
  language: string;
  text: string;
  accuracy: number;
  wpm: number;
  avgGapSec: number | null;
  fumbleCount: number;
  missed: string[];
  substituted: { expected: string; said: string }[];
};

function getVisitorId(request: Request, context: Context) {
  const currentId = context.cookies.get(SESSION_COOKIE);
  if (currentId && UUID_PATTERN.test(currentId)) return currentId;

  const visitorId = crypto.randomUUID();
  context.cookies.set({
    name: SESSION_COOKIE,
    value: visitorId,
    path: "/",
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "Lax",
    maxAge: 60 * 60 * 24 * 365 * 2,
  });
  return visitorId;
}

function describeAttempt(attempt: Attempt, index: number, requestLanguage: string) {
  const parts = [
    `Attempt ${index + 1}:`,
    attempt.language === requestLanguage ? `target "${attempt.text}"` : "target sentence in a different language, not shown",
    `accuracy ${attempt.accuracy}%`,
    attempt.wpm ? `${attempt.wpm} words per minute` : "",
    attempt.avgGapSec != null ? `average pause ${attempt.avgGapSec.toFixed(1)}s` : "",
    attempt.missed.length && attempt.language === requestLanguage
      ? `omitted words: ${attempt.missed.join(", ")}`
      : "",
    attempt.substituted.length && attempt.language === requestLanguage
      ? `misheard words: ${attempt.substituted.map((pair) => `${pair.expected} heard as ${pair.said}`).join("; ")}`
      : "",
  ].filter(Boolean);
  return parts.join("; ");
}

function extractJsonObject(content: string) {
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try {
    return JSON.parse(content.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export default async (request: Request, context: Context) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return Response.json({ item: null, error: "The voice coach is not configured yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const language = typeof body?.language === "string" && body.language in LANGUAGES ? body.language : "hi-IN";
    const tier = Number.isInteger(body?.tier) ? Math.max(0, Math.min(3, body.tier as number)) : 1;

    const visitorId = getVisitorId(request, context);
    const progress = await getStore({ name: "some-progress", consistency: "strong" }).get(
      `visitors/${visitorId}`,
      { type: "json" },
    );
    const attempts: Attempt[] =
      progress && Array.isArray((progress as { attempts?: unknown }).attempts)
        ? ((progress as { attempts: Attempt[] }).attempts.slice(-MAX_ATTEMPTS_IN_PROMPT))
        : [];
    const focusPhonemes: string[] =
      progress && Array.isArray((progress as { focusPhonemes?: unknown }).focusPhonemes)
        ? ((progress as { focusPhonemes: string[] }).focusPhonemes.slice(0, 6))
        : [];

    const promptLines = [
      `Language: ${LANGUAGES[language]}`,
      `Exercise level: ${TIER_LABELS[tier]}`,
      focusPhonemes.length ? `Sounds the patient struggles with most: ${focusPhonemes.join(", ")}` : "",
      attempts.length
        ? `Recent practice (most recent last):\n${attempts.map((attempt, index) => describeAttempt(attempt, index, language)).join("\n")}`
        : "No previous attempts recorded yet; start with a comfortable everyday sentence.",
      attempts.length ? `Do not reuse any sentence the patient has already practised.` : "",
      language === "en-IN"
        ? `CRITICAL: the sentence MUST be plain English in Latin script only — no words in any other script.`
        : `CRITICAL: the sentence MUST be written in ${LANGUAGES[language]} using its own native script. Never output Devanagari unless the requested language is Hindi or Marathi.`,
      `Design the NEXT exercise so it gently rehearses the sounds and words that were omitted or misheard, keeping the level at ${TIER_LABELS[tier]}.`,
    ].filter(Boolean);

    const systemPrompt =
      "You design oral-motor speech practice exercises for a guided speech rehabilitation app. These exercises are practice material, not clinical therapy. Reply with ONE exercise only, as JSON, no other text: {\"text\": \"<the practice sentence in the requested language, in that language's native script>\", \"focus\": [\"<two or three short letters or syllables from the sentence worth rehearsing>\"], \"note\": \"<one short friendly instruction in English, under 90 characters>\"}. The sentence must sound natural, be suitable for an adult to say aloud, be written in the exact language requested in the user message, and be 1-2 words for single words, 3-5 words for short phrases, and 6-12 words for sentences.";

    const buildRequestBody = (extraReminder?: string) =>
      JSON.stringify({
        model: "sarvam-105b-conversations",
        messages: [
          { role: "system", content: systemPrompt },
          {
            role: "user",
            content: [promptLines.join("\n"), extraReminder].filter(Boolean).join("\n\n"),
          },
        ],
        temperature: 0.6,
        max_tokens: 200,
      });

    let parsed: Record<string, unknown> | null = null;
    for (let attemptIndex = 0; attemptIndex < 2 && !parsed; attemptIndex += 1) {
      const response = await fetch("https://api.sarvam.ai/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: buildRequestBody(
          attemptIndex === 0
            ? undefined
            : `Reminder: reply ONLY with the exercise sentence written in ${LANGUAGES[language]}. A sentence in any other language is useless.`,
        ),
      });

      if (!response.ok) {
        console.error("Sarvam coach request failed", response.status, await response.text());
        return Response.json({ item: null });
      }

      const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const content = data.choices?.[0]?.message?.content ?? "";
      const candidate = extractJsonObject(content);
      const text = typeof candidate?.text === "string" ? candidate.text.trim() : "";
      const scriptPattern = SCRIPT_RANGES[language];
      if (text && text.length <= 300 && (!scriptPattern || scriptPattern.test(text))) {
        parsed = candidate;
      }
    }

    const text = typeof parsed?.text === "string" ? parsed.text.trim() : "";
    if (!text) {
      return Response.json({ item: null });
    }

    return Response.json({
      item: {
        id: `s-${Date.now()}`,
        text,
        kicker: TIER_LABELS[tier],
        phonemes: Array.isArray(parsed?.focus)
          ? (parsed.focus as unknown[])
              .filter((value): value is string => typeof value === "string" && value.length > 0 && value.length <= 4)
              .slice(0, 3)
          : [],
        focus: typeof parsed?.note === "string" ? parsed.note.slice(0, 140) : "",
        source: "sarvam",
        language,
        tier,
      },
    });
  } catch (error) {
    console.error("Sarvam coach request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ item: null });
  }
};

export const config: Config = {
  path: "/api/some/coach",
  method: "POST",
};
