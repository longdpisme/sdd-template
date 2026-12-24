export const MAX_NAME_LENGTH = 40;

export type Greeting =
  | { kind: "greeted"; name: string }
  | { kind: "rejected"; reason: "empty" | "too_long" };

export function greet(input: string): Greeting {
  const name = input.trim();
  if (name === "") return { kind: "rejected", reason: "empty" };
  if (name.length > MAX_NAME_LENGTH) {
    return { kind: "rejected", reason: "too_long" };
  }
  return { kind: "greeted", name };
}
