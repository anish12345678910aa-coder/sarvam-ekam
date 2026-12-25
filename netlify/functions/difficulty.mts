import type { Config, Context } from "@netlify/functions";
import { getStore } from "@netlify/blobs";

const SESSION_COOKIE = "drift_score_session";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const DDA_GAMES = ["words", "numbers", "symbols", "listening", "spatial", "assamese", "hindi"];
const LEVEL_MIN = 1;
const LEVEL_MAX = 5;
const difficultyStore = getStore({ name: "game-difficulty", consistency: "strong" });

type GameDifficulty = {
  level: number;
  ema: number | null;
  rounds: number;
};

type DifficultyProfile = Record<string, GameDifficulty>;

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

function sanitizeProfile(value: unknown): DifficultyProfile {
  const source = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const profile: DifficultyProfile = {};

  DDA_GAMES.forEach((game) => {
    const entry = source[game] as Partial<GameDifficulty> | undefined;
    const level = Number(entry?.level);
    const rounds = Number(entry?.rounds);
    const ema = Number(entry?.ema);
    profile[game] = {
      level: Number.isInteger(level) ? Math.max(LEVEL_MIN, Math.min(LEVEL_MAX, level)) : 1,
      ema: Number.isFinite(ema) && ema >= 0 && ema <= 1 ? ema : null,
      rounds: Number.isInteger(rounds) && rounds >= 0 ? Math.min(rounds, 100000) : 0,
    };
  });

  return profile;
}

export default async (request: Request, context: Context) => {
  const visitorId = getVisitorId(request, context);
  const key = `visitors/${visitorId}`;

  try {
    if (request.method === "GET") {
      const stored = await difficultyStore.get(key, { type: "json" });
      return Response.json({ profile: sanitizeProfile(stored) });
    }

    if (request.method === "POST") {
      const body = await request.json().catch(() => null);
      const profile = sanitizeProfile(body?.profile);
      await difficultyStore.setJSON(key, profile);
      return Response.json({ profile });
    }

    return Response.json({ error: "Method not allowed." }, { status: 405 });
  } catch (error) {
    console.error("Difficulty request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({ error: "Difficulty settings are unavailable right now." }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/difficulty",
};
