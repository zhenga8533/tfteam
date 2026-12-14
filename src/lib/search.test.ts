import { parseSearchWith, stringifySearchWith } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { parseSearchValue } from "./search";

const parse = parseSearchWith(parseSearchValue);
const stringify = stringifySearchWith(JSON.stringify, parseSearchValue);

describe("search params", () => {
  it("keeps a patch like 16.10 as typed, rather than the number 16.1", () => {
    expect(parse("?patch=16.10")).toEqual({ patch: "16.10" });
    expect(parse("?patch=18.4&level=8&q=ahri&on=true")).toEqual({ patch: 18.4, level: 8, q: "ahri", on: true });
  });

  it("round-trips the values the site writes", () => {
    for (const search of [{ patch: "16.10" }, { patch: "16.1" }, { list: "abc_-" }, { level: 8 }, { tags: ["a"] }]) {
      expect(parse(stringify(search))).toEqual(search);
    }
  });
});
