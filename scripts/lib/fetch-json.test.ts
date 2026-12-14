import { describe, expect, it } from "vitest";
import { fetchJson } from "./fetch-json.ts";

const noWait = async () => {};

describe("fetchJson", () => {
  it("retries server errors and network failures, then returns the body", async () => {
    const answers = [new Error("socket hang up"), new Response("busy", { status: 503 }), Response.json({ ok: 1 })];
    let calls = 0;
    const result = await fetchJson<{ ok: number }>(
      "https://example.test/a.json",
      async () => {
        const answer = answers[calls++]!;
        if (answer instanceof Error) throw answer;
        return answer;
      },
      noWait,
    );
    expect(result).toEqual({ ok: 1 });
    expect(calls).toBe(3);
  });

  it("fails at once on a client error", async () => {
    let calls = 0;
    const missing = async () => {
      calls += 1;
      return new Response("nope", { status: 404, statusText: "Not Found" });
    };
    await expect(fetchJson("https://example.test/b.json", missing, noWait)).rejects.toThrow(/404 Not Found/);
    expect(calls).toBe(1);
  });

  it("gives up after a few attempts", async () => {
    let calls = 0;
    const down = async () => {
      calls += 1;
      return new Response("down", { status: 502 });
    };
    await expect(fetchJson("https://example.test/c.json", down, noWait)).rejects.toThrow(/502/);
    expect(calls).toBe(4);
  });
});
