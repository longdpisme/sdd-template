import { expect, test } from "vitest";
import { buildApp } from "../src/app.ts";
import { greet, MAX_NAME_LENGTH } from "../src/greeting.ts";

test("greets by the trimmed name", () => {
  expect(greet("  An ")).toEqual({ kind: "greeted", name: "An" });
});

test("rejects an empty name and a name over the limit", () => {
  expect(greet("  ")).toEqual({ kind: "rejected", reason: "empty" });
  expect(greet("a".repeat(MAX_NAME_LENGTH)).kind).toBe("greeted");
  expect(greet("a".repeat(MAX_NAME_LENGTH + 1))).toEqual({
    kind: "rejected",
    reason: "too_long",
  });
});

test("answers over HTTP", async () => {
  const app = await buildApp();
  const get = (url: string) => app.inject({ method: "GET", url });

  expect((await get("/health")).json()).toEqual({ status: "ok" });
  expect((await get("/api/greeting?name=An")).json()).toEqual({
    kind: "greeted",
    name: "An",
  });
  expect((await get("/api/greeting?name=")).statusCode).toBe(400);
  expect((await get("/api/greeting")).statusCode).toBe(400);

  await app.close();
});
