import type { Greeting } from "@app/server/greeting";
import { type FormEvent, useState } from "react";
import type { GreetingState } from "./greeting-state.ts";
import { messageOf, vi } from "./vi.ts";

async function requestGreeting(name: string): Promise<GreetingState> {
  try {
    const response = await fetch(
      `/api/greeting?${new URLSearchParams({ name })}`,
    );
    // 400 carries the reason for the rejection.
    if (!response.ok && response.status !== 400) return { kind: "failed" };
    return (await response.json()) as Greeting;
  } catch {
    return { kind: "failed" };
  }
}

export function App() {
  const [name, setName] = useState("");
  const [state, setState] = useState<GreetingState>({ kind: "idle" });

  async function submit(event: FormEvent) {
    event.preventDefault();
    setState({ kind: "loading" });
    setState(await requestGreeting(name));
  }

  return (
    <main>
      <h1>{vi.title}</h1>
      <form onSubmit={submit}>
        <label>
          {vi.name}
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <button type="submit" disabled={state.kind === "loading"}>
          {vi.submit}
        </button>
      </form>
      <p role="status">{messageOf(state)}</p>
    </main>
  );
}
