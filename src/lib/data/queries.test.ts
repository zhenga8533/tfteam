import { afterEach, describe, expect, it, vi } from "vitest";
import { statsQuery } from "./queries";

const respond = (body: string, status: number, contentType: string) =>
  vi.stubGlobal("fetch", async () => new Response(body, { status, headers: { "content-type": contentType } }));

const load = () => statsQuery("latest", 18).queryFn!({} as never);

describe("stats queries", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reads a missing stats file, or the dev server's page in its place, as no stats", async () => {
    respond("Not found", 404, "text/html");
    expect(await load()).toBeNull();
    respond("<!doctype html>", 200, "text/html");
    expect(await load()).toBeNull();
  });

  it("fails on a server error rather than reading it as no stats", async () => {
    respond("<h1>Bad gateway</h1>", 502, "text/html");
    await expect(load()).rejects.toThrow(/502/);
  });

  it("returns the stats", async () => {
    respond('{"set":18}', 200, "application/json");
    expect(await load()).toEqual({ set: 18 });
  });
});
