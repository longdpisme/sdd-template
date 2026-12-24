import type { Greeting } from "@app/server/greeting";

export type GreetingState =
  { kind: "idle" } | { kind: "loading" } | { kind: "failed" } | Greeting;
