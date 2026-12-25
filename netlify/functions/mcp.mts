import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import type { Config } from "@netlify/functions";
import { z } from "zod";

type Goal = "focus" | "verbal_memory" | "working_memory" | "language" | "spatial_memory";
type Language = "english" | "assamese" | "hindi" | "bangla";

type Game = {
  id: string;
  name: string;
  path: string;
  description: string;
  goals: Goal[];
  languages: Language[];
};

const games: readonly Game[] = [
  {
    id: "words",
    name: "Word Fade",
    path: "/#/game/words",
    description: "Memorize a short set of English words and recall them after they fade.",
    goals: ["verbal_memory", "working_memory", "focus"],
    languages: ["english"],
  },
  {
    id: "numbers",
    name: "Catch the Number",
    path: "/#/game/numbers",
    description: "Hold a sequence of digits in mind and enter it from memory.",
    goals: ["working_memory", "focus"],
    languages: ["english", "assamese", "hindi"],
  },
  {
    id: "symbols",
    name: "Sequence Stream",
    path: "/#/game/symbols",
    description: "Remember and reproduce a visual sequence of symbols.",
    goals: ["working_memory", "focus", "spatial_memory"],
    languages: ["english", "assamese", "hindi"],
  },
  {
    id: "listening",
    name: "Hear & Name",
    path: "/#/game/listening",
    description: "Practice retrieving English words from spoken letter cues.",
    goals: ["language", "focus"],
    languages: ["english"],
  },
  {
    id: "spatial",
    name: "Grid Recall",
    path: "/#/game/spatial",
    description: "Study highlighted tiles and recreate their positions on a grid.",
    goals: ["spatial_memory", "working_memory", "focus"],
    languages: ["english", "assamese", "hindi"],
  },
  {
    id: "assamese",
    name: "Word Fade · Regional Languages",
    path: "/#/game/assamese",
    description: "Memorize and recognize a short set of Assamese, Mizo, Manipuri, or Bangla words.",
    goals: ["language", "verbal_memory", "focus"],
    languages: ["assamese", "bangla"],
  },
  {
    id: "hindi",
    name: "Word Fade · Hindi",
    path: "/#/game/hindi",
    description: "Memorize and recognize a short set of Hindi words.",
    goals: ["language", "verbal_memory", "focus"],
    languages: ["hindi"],
  },
  {
    id: "puzzle",
    name: "Photo Puzzle",
    path: "/#/game/puzzle",
    description: "Upload a personal photo and reassemble it from ten interlocking jigsaw pieces.",
    goals: ["spatial_memory", "working_memory", "focus"],
    languages: ["english", "assamese", "hindi"],
  },
];

const goalSchema = z.enum(["focus", "verbal_memory", "working_memory", "language", "spatial_memory"]);
const languageSchema = z.enum(["english", "assamese", "hindi", "bangla"]);
const paceSchema = z.enum(["gentle", "standard", "challenging"]);

function createServer() {
  const server = new McpServer({
    name: "drift-lab",
    title: "Drift Lab Cognitive Arcade",
    version: "1.0.0",
  });

  server.registerResource(
    "app-overview",
    "cognitive-rehab://app/overview",
    {
      title: "Drift Lab overview",
      description: "Purpose, audience, capabilities, and boundaries of the Drift Lab web app.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: [
            "# Drift Lab",
            "",
            "Drift Lab is a compact cognitive practice web app with memory, attention, language, listening, and spatial exercises.",
            "It supports English, Assamese, Bangla, and Hindi activities, keeps a session score in the browser, and includes a private cookie-scoped medication task list.",
            "",
            "The app is for practice and general support. It does not diagnose, treat, or replace advice from a qualified clinician.",
            "The public MCP server intentionally does not expose medication tasks or other user-specific data.",
          ].join("\n"),
        },
      ],
    }),
  );

  server.registerResource(
    "game-catalog",
    "cognitive-rehab://games/catalog",
    {
      title: "Cognitive game catalog",
      description: "Structured catalog of the exercises available in Drift Lab.",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify({ games }, null, 2),
        },
      ],
    }),
  );

  server.registerResource(
    "safety-guidance",
    "cognitive-rehab://safety/guidance",
    {
      title: "Safety guidance",
      description: "Usage boundaries for cognitive practice and health-related questions.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: [
            "# Safety guidance",
            "",
            "Keep sessions short, stop if an exercise causes distress or unusual fatigue, and use a comfortable pace.",
            "Do not use game performance as a diagnosis or medication decision aid.",
            "For new, worsening, or urgent symptoms, contact a qualified clinician or local emergency services as appropriate.",
          ].join("\n"),
        },
      ],
    }),
  );

  server.registerTool(
    "list_exercises",
    {
      title: "List cognitive exercises",
      description: "List Drift Lab exercises, optionally filtered by goal and language.",
      inputSchema: z.object({
        goal: goalSchema.optional().describe("The cognitive skill to practice."),
        language: languageSchema.optional().describe("The preferred exercise language."),
      }),
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ goal, language }) => {
      const matchingGames = games.filter(
        (game) => (!goal || game.goals.includes(goal)) && (!language || game.languages.includes(language)),
      );
      const result = { games: matchingGames };

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        structuredContent: result,
      };
    },
  );

  server.registerTool(
    "recommend_session",
    {
      title: "Recommend a cognitive practice session",
      description: "Create a short, non-clinical Drift Lab session from a goal, language, duration, and pace.",
      inputSchema: z.object({
        goal: goalSchema.describe("The main cognitive skill to practice."),
        language: languageSchema.default("english").describe("The preferred language."),
        durationMinutes: z.number().int().min(5).max(30).default(10),
        pace: paceSchema.default("gentle"),
      }),
      annotations: {
        readOnlyHint: true,
        idempotentHint: true,
        openWorldHint: false,
      },
    },
    async ({ goal, language, durationMinutes, pace }) => {
      const eligibleGames = games.filter((game) => game.languages.includes(language));
      const rankedGames = [...eligibleGames].sort((first, second) => {
        const firstMatches = first.goals.includes(goal) ? 1 : 0;
        const secondMatches = second.goals.includes(goal) ? 1 : 0;
        return secondMatches - firstMatches;
      });
      const exerciseCount = durationMinutes < 10 ? 1 : durationMinutes < 20 ? 2 : 3;
      const selectedGames = rankedGames.slice(0, exerciseCount);
      const baseMinutes = Math.floor(durationMinutes / selectedGames.length);
      const extraMinutes = durationMinutes % selectedGames.length;
      const session = selectedGames.map((game, index) => ({
        id: game.id,
        name: game.name,
        path: game.path,
        minutes: baseMinutes + (index < extraMinutes ? 1 : 0),
        guidance:
          pace === "gentle"
            ? "Use the easiest comfortable level and pause between rounds."
            : pace === "challenging"
              ? "Increase difficulty only while responses remain comfortable and accurate."
              : "Use a steady level and take a brief pause if concentration drops.",
      }));
      const result = {
        goal,
        language,
        durationMinutes,
        pace,
        session,
        safetyNote: "This is a practice suggestion, not medical advice. Stop if the session causes distress or unusual fatigue.",
      };

      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
        structuredContent: result,
      };
    },
  );

  server.registerPrompt(
    "plan_cognitive_session",
    {
      title: "Plan a Drift Lab session",
      description: "Create a concise prompt for selecting a safe, goal-oriented practice session.",
      argsSchema: z.object({
        goal: goalSchema,
        language: languageSchema.default("english"),
        durationMinutes: z.number().int().min(5).max(30).default(10),
        notes: z.string().max(500).optional(),
      }),
    },
    ({ goal, language, durationMinutes, notes }) => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: [
              `Plan a ${durationMinutes}-minute Drift Lab practice session for ${goal.replaceAll("_", " ")}.`,
              `Prefer ${language} activities and use only exercises in the cognitive-rehab://games/catalog resource.`,
              "Keep the plan supportive and non-clinical, include short rests, and do not infer a diagnosis from performance.",
              notes ? `Additional context: ${notes}` : "",
            ]
              .filter(Boolean)
              .join("\n"),
          },
        },
      ],
    }),
  );

  return server;
}

const handler = createMcpHandler(createServer, {
  legacy: "stateless",
  responseMode: "auto",
  onerror: (error) => console.error("MCP request failed", error.message),
});

export default async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Headers": "Content-Type, Authorization, MCP-Protocol-Version, MCP-Session-Id, Last-Event-ID",
        "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Max-Age": "86400",
      },
    });
  }

  const response = await handler.fetch(request);
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Access-Control-Expose-Headers", "MCP-Protocol-Version, MCP-Session-Id");
  headers.set("Cache-Control", "no-store");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
};

export const config: Config = {
  path: "/mcp",
};
