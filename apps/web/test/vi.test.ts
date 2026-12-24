import { MAX_NAME_LENGTH } from "@app/server/greeting";
import { expect, test } from "vitest";
import { messageOf } from "../src/vi.ts";

test("greets by name", () => {
  expect(messageOf({ kind: "greeted", name: "An" })).toBe("Chào An!");
});

test("names the same limit as the server", () => {
  expect(messageOf({ kind: "rejected", reason: "too_long" })).toContain(
    String(MAX_NAME_LENGTH),
  );
});
