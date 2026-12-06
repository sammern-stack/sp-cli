import { describe, expect, it } from "vitest";
import { toNames } from "./names.js";

describe("toNames", () => {
  it("keeps a single lowercase word in all three casings", () => {
    expect(toNames("lists")).toEqual({
      camel: "lists",
      pascal: "Lists",
      kebab: "lists",
    });
  });
});
