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

  it.each(["user-profile", "user_profile", "userProfile", "UserProfile"])(
    'converts "%s" to the same three casings',
    (input) => {
      expect(toNames(input)).toEqual({
        camel: "userProfile",
        pascal: "UserProfile",
        kebab: "user-profile",
      });
    },
  );
});
