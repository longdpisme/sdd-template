import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import fastifyStatic from "@fastify/static";
import Fastify, { type FastifyInstance } from "fastify";
import { greet } from "./greeting.ts";

// Resolves to apps/web/dist from both src/ and dist/.
const WEB_ROOT = fileURLToPath(new URL("../../web/dist", import.meta.url));

export async function buildApp({
  logger = false,
} = {}): Promise<FastifyInstance> {
  const app = Fastify({ logger });

  app.get("/health", async () => ({ status: "ok" }));

  app.get<{ Querystring: { name: string } }>(
    "/api/greeting",
    {
      schema: {
        querystring: {
          type: "object",
          required: ["name"],
          properties: { name: { type: "string" } },
        },
      },
    },
    async (request, reply) => {
      const greeting = greet(request.query.name);
      switch (greeting.kind) {
        case "greeted":
          return greeting;
        case "rejected":
          return reply.code(400).send(greeting);
      }
    },
  );

  // In development Vite serves the web app, so there may be no build.
  if (existsSync(WEB_ROOT)) {
    await app.register(fastifyStatic, { root: WEB_ROOT });
  }
  return app;
}
