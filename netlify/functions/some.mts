import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

const SESSION_COOKIE = "drift_some_session";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LANG_PATTERN = /^[a-z]{2,3}(-[A-Za-z]{2,4})?$/;
const MAX_ATTEMPTS = 20;

type SomeAttempt = {
  itemId: string;
  language: string;
  text: string;
  accuracy: number;
  wpm: number;
  avgGapSec: number | null;
  fumbleCount: number;
  fluencyScore: number;
  missed: string[];
  substituted: { expected: string; said: string }[];
  createdAt: string;
};

type SomeProgress = {
  tier: number;
  language: string;
  phonemeStats: Record<string, number>;
  focusPhonemes: string[];
  totalSessions: number;
  attempts: SomeAttempt[];
};

const EMPTY_PROGRESS: SomeProgress = {
  tier: 0,
  language: "hi-IN",
  phonemeStats: {},
  focusPhonemes: [],
  totalSessions: 0,
  attempts: [],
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

const store = getStore({ name: "some-progress", consistency: "strong" });

async function readProgress(visitorId: string): Promise<SomeProgress> {
  const stored = await store.get(`visitors/${visitorId}`, { type: "json" });
  if (!stored || typeof stored !== "object") return { ...EMPTY_PROGRESS, attempts: [] };
  const doc = stored as Partial<SomeProgress>;
  const attempts = Array.isArray(doc.attempts) ? (doc.attempts as SomeAttempt[]) : [];
  return {
    tier: Number.isInteger(doc.tier) ? Math.max(0, Math.min(3, doc.tier as number)) : 0,
    language: typeof doc.language === "string" && LANG_PATTERN.test(doc.language) ? doc.language : "hi-IN",
    phonemeStats: doc.phonemeStats && typeof doc.phonemeStats === "object" ? doc.phonemeStats : {},
    focusPhonemes: Array.isArray(doc.focusPhonemes) ? (doc.focusPhonemes as string[]) : [],
    totalSessions: Number.isInteger(doc.totalSessions) ? (doc.totalSessions as number) : 0,
    attempts: attempts.slice(-MAX_ATTEMPTS),
  };
}

function clampNumber(value: unknown, min: number, max: number) {
  return typeof value === "number" && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : null;
}

export default async (request: Request, context: Context) => {
  const visitorId = getVisitorId(request, context);

  try {
    if (request.method === "GET") {
      return Response.json(await readProgress(visitorId));
    }

    if (request.method === "POST") {
      const body = await request.json();
      const itemId = typeof body?.itemId === "string" ? body.itemId.slice(0, 120) : "";
      const text = typeof body?.text === "string" ? body.text.slice(0, 400) : "";
      const language = typeof body?.language === "string" && LANG_PATTERN.test(body.language) ? body.language : "hi-IN";
      const accuracy = clampNumber(body?.accuracy, 0, 100);
      const wpm = clampNumber(body?.wpm, 0, 400);

      if (!itemId || accuracy === null) {
        return Response.json({ error: "An exercise id and accuracy are required." }, { status: 400 });
      }

      const progress = await readProgress(visitorId);
      const attempt: SomeAttempt = {
        itemId,
        language,
        text,
        accuracy: Math.round(accuracy),
        wpm: wpm ?? 0,
        avgGapSec: clampNumber(body?.avgGapSec, 0, 60),
        fumbleCount: clampNumber(body?.fumbleCount, 0, 100) ?? 0,
        fluencyScore: clampNumber(body?.fluencyScore, 0, 100) ?? 0,
        missed: Array.isArray(body?.missed)
          ? (body.missed as unknown[]).filter((word): word is string => typeof word === "string").slice(0, 20)
          : [],
        substituted: Array.isArray(body?.substituted)
          ? (body.substituted as unknown[])
              .filter(
                (pair): pair is { expected: string; said: string } =>
                  !!pair &&
                  typeof (pair as { expected?: unknown }).expected === "string" &&
                  typeof (pair as { said?: unknown }).said === "string",
              )
              .map((pair) => ({ expected: pair.expected.slice(0, 40), said: pair.said.slice(0, 40) }))
              .slice(0, 20)
          : [],
        createdAt: new Date().toISOString(),
      };

      const phonemeStats = { ...progress.phonemeStats };
      const phonemes = Array.isArray(body?.phonemes)
        ? (body.phonemes as unknown[]).filter((p): p is string => typeof p === "string" && p.length <= 4).slice(0, 12)
        : [];
      if (attempt.accuracy < 80) {
        for (const phoneme of phonemes) {
          phonemeStats[phoneme] = (phonemeStats[phoneme] ?? 0) + 1;
        }
      } else {
        for (const phoneme of phonemes) {
          phonemeStats[phoneme] = Math.max(0, (phonemeStats[phoneme] ?? 0) - 0.5);
        }
      }
      const focusPhonemes = Object.entries(phonemeStats)
        .filter(([, count]) => count >= 1)
        .sort((left, right) => right[1] - left[1])
        .slice(0, 6)
        .map(([phoneme]) => phoneme);

      const next: SomeProgress = {
        tier: Number.isInteger(body?.tier) ? Math.max(0, Math.min(3, body.tier as number)) : progress.tier,
        language,
        phonemeStats,
        focusPhonemes,
        totalSessions: progress.totalSessions + 1,
        attempts: [...progress.attempts, attempt].slice(-MAX_ATTEMPTS),
      };

      await store.setJSON(`visitors/${visitorId}`, next);
      return Response.json(next);
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("SOME progress request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Speech practice progress could not be saved." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/some",
  method: ["GET", "POST"],
};
