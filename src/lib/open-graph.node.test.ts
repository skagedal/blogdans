import { describe, expect, it } from "vitest";
import { ogLocale } from "./open-graph";

describe("ogLocale", () => {
  it("defaults to American English", () => {
    expect(ogLocale()).toBe("en_US");
  });

  it("adds a territory to a bare language", () => {
    expect(ogLocale("sv")).toBe("sv_SE");
  });

  it("keeps an explicit territory", () => {
    expect(ogLocale("en-GB")).toBe("en_GB");
  });

  it("is undefined for a language without a known territory", () => {
    expect(ogLocale("tlh")).toBeUndefined();
  });
});
