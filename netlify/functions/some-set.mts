import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";
import OpenAI from "openai";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const SESSION_COOKIE = "drift_some_session";
const SET_SIZE = 6;
const MAX_ITEMS_IN_PROMPT = 24;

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

const TIER_WORD_COUNTS: Record<number, string> = {
  0: "exactly 1 word",
  1: "3 to 5 words",
  2: "6 to 10 words",
  3: "8 to 12 words",
};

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

function normalizeText(text: string) {
  return text.replace(/[।,.!?…"'“”:;()\u093C]/g, "").replace(/\s+/g, " ").trim();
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

function gatewayClient() {
  const baseURL = process.env.OPENAI_BASE_URL || process.env.NETLIFY_AI_GATEWAY_URL?.replace(/\/?$/, "/") + "v1";
  const apiKey = process.env.OPENAI_API_KEY || process.env.NETLIFY_AI_GATEWAY_KEY;
  if (!baseURL || !apiKey) return null;
  return new OpenAI({ baseURL, apiKey });
}

export default async (request: Request, context: Context) => {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed." }, { status: 405 });
  }

  const client = gatewayClient();
  if (!client) {
    return Response.json({ items: null, error: "The exercise generator is not configured yet." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const language = typeof body?.language === "string" && body.language in LANGUAGES ? body.language : "hi-IN";
    const tier = Number.isInteger(body?.tier) ? Math.max(0, Math.min(3, body.tier as number)) : 1;
    const recentFromClient = Array.isArray(body?.recent)
      ? (body.recent as unknown[]).filter((t): t is string => typeof t === "string").slice(0, MAX_ITEMS_IN_PROMPT)
      : [];

    const visitorId = getVisitorId(request, context);
    let recentFromServer: string[] = [];
    try {
      const progress = await getStore({ name: "some-progress", consistency: "eventual" }).get(
        `visitors/${visitorId}`,
        { type: "json" },
      );
      if (progress && Array.isArray((progress as { attempts?: unknown }).attempts)) {
        recentFromServer = (progress as { attempts: { text?: string }[] }).attempts
          .map((attempt) => (typeof attempt?.text === "string" ? attempt.text : ""))
          .filter(Boolean)
          .slice(-MAX_ITEMS_IN_PROMPT);
      }
    } catch (storeError) {
      console.error(
        "Gateway exercise set could not read recent practice",
        storeError instanceof Error ? storeError.message : "Unknown error",
      );
    }

    const seen = new Set<string>();
    for (const text of [...recentFromServer, ...recentFromClient]) {
      const normalized = normalizeText(text);
      if (normalized) seen.add(normalized);
    }

    const systemPrompt =
      "You design oral-motor speech practice exercises for a guided speech rehabilitation app. These exercises are practice material, not clinical therapy. " +
      "Reply ONLY with JSON, no other text: {\"items\":[{\"text\":\"<exercise in the requested language, in that language's native script>\",\"phonemes\":[\"<one single consonant letter from the text>\",\"<another>\"],\"note\":\"<one short friendly instruction in English, under 90 characters>\"}]. " +
      `Produce ${SET_SIZE} exercises for one practice set. Each text must be ${TIER_WORD_COUNTS[tier]}. ` +
      "VARIETY RULES, in order of importance: 1) no exercise text may repeat any other text in the set; 2) no exercise may reuse a full phrase or sentence from the recent list in the user message; 3) use fresh word combinations — build each exercise around different everyday topics (food, weather, family, travel, chores, nature, market) so the set feels varied; " +
      "4) the phonemes array must contain 2 or 3 single consonant letters taken directly from that exercise's text, written in the same script as the text; " +
      "5) every text must sound natural and be suitable for an adult to say aloud.";

    const userPrompt = [
      `Language: ${LANGUAGES[language]}`,
      `Exercise level: ${["single words", "short phrases", "simple sentences", "everyday sentences"][tier]}`,
      seen.size
        ? `Recently practised items — do NOT reuse these texts or their near-duplicates:\n${[...seen].map((text) => `- ${text}`).join("\n")}`
        : "No previous practice recorded yet.",
      language === "en-IN"
        ? "CRITICAL: every text MUST be plain English in Latin script only."
        : `CRITICAL: every text MUST be written in ${LANGUAGES[language]} using its own native script.`,
    ]
      .filter(Boolean)
      .join("\n\n");

    const completion = await client.chat.completions.create({
      model: "gpt-5.4-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 900,
    });

    const content = completion.choices[0]?.message?.content ?? "";
    const parsed = extractJsonObject(content);
    const rawItems = Array.isArray(parsed?.items) ? (parsed.items as unknown[]) : [];
    const scriptPattern = SCRIPT_RANGES[language];

    const items: Record<string, unknown>[] = [];
    const usedTexts = new Set<string>();
    for (const raw of rawItems) {
      const record = raw as { text?: unknown; phonemes?: unknown; note?: unknown };
      const text = typeof record?.text === "string" ? record.text.trim() : "";
      const normalized = normalizeText(text);
      if (!text || text.length > 300 || !normalized || seen.has(normalized) || usedTexts.has(normalized)) continue;
      if (scriptPattern && !scriptPattern.test(text)) continue;
      const wordCount = normalized.split(/\s+/).length;
      if (tier === 0 && wordCount !== 1) continue;
      if (tier === 1 && (wordCount < 2 || wordCount > 6)) continue;
      if (tier === 2 && (wordCount < 4 || wordCount > 12)) continue;
      if (tier === 3 && (wordCount < 4 || wordCount > 14)) continue;
      usedTexts.add(normalized);
      items.push({
        id: `g-${crypto.randomUUID()}`,
        text,
        phonemes: Array.isArray(record?.phonemes)
          ? (record.phonemes as unknown[])
              .filter((value): value is string => typeof value === "string" && value.length > 0 && value.length <= 4)
              .slice(0, 3)
          : [],
        kicker: ["Word", "Short phrase", "Simple sentence", "Daily-use sentence"][tier],
        focus: typeof record?.note === "string" ? record.note.slice(0, 140) : "",
        source: "gateway",
        language,
        tier,
      });
    }

    if (!items.length) {
      console.error("Gateway exercise set produced no usable items");
      return Response.json({ items: null });
    }

    return Response.json({ items: items.slice(0, SET_SIZE), language, tier });
  } catch (error) {
    console.error("Gateway exercise set request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ items: null });
  }
};

export const config: Config = {
  path: "/api/some/set",
  method: ["GET", "POST"],
};
