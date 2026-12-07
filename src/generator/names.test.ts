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

  const validateDigits: [
    input: string,
    expected: ReturnType<typeof toNames>,
  ][] = [
    [
      "api-v2",
      {
        camel: "apiV2",
        pascal: "ApiV2",
        kebab: "api-v2",
      },
    ],
    [
      "apiV2",
      {
        camel: "apiV2",
        pascal: "ApiV2",
        kebab: "api-v2",
      },
    ],
    [
      "ApiV2",
      {
        camel: "apiV2",
        pascal: "ApiV2",
        kebab: "api-v2",
      },
    ],
    [
      "v2Api",
      {
        camel: "v2Api",
        pascal: "V2Api",
        kebab: "v2-api",
      },
    ],
  ];

  it.each(validateDigits)(
    "digits stay on the word they belong to: %s",
    (input, expected) => {
      expect(toNames(input)).toEqual(expected);
    },
  );

  const invalidNames = [
    ["empty string", ""],
    ["starts with digit", "2boards"],
    ["starts with a separator", "-boards"],
    ["has two separators in a row", "boards--api"],
    ["has an invalid character (not a letter, digit, - or _)", "boa$rd!s"],
  ];

  it.each(invalidNames)(
    "if invalid name such as %s was provided, it should throw",
    (_description, input) => {
      expect(() => toNames(input)).toThrow(/Invalid name/g);
    },
  );
});
