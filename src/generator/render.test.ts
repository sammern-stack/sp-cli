import { describe, it, expect } from "vitest";
import { render } from "./render.js";
import type { Names } from "./names.js";

describe("render", () => {
  const names: Names = {
    camel: "userProfile",
    pascal: "UserProfile",
    kebab: "user-profile",
  };

  it("returns template without placeholder unchanged", () => {
    const template = `export const something = () => {}`;
    expect(render(template, names)).toBe(template);
  });

  it("replaces every {{name}} with the camel-case name", () => {
    const template = `const {{name}} = create({{name}})`;
    expect(render(template, names)).toBe(
      `const userProfile = create(userProfile)`,
    );
  });

  it("replaces {{Name}} with pascal case and {{name-kebab}} with kebab case", () => {
    const template = [
      "import { {{Name}} } from './{{name-kebab}}.js'",
      "export const {{name}} = new {{Name}}()",
    ].join("\n");
    expect(render(template, names)).toBe(
      [
        "import { UserProfile } from './user-profile.js'",
        "export const userProfile = new UserProfile()",
      ].join("\n"),
    );
  });

  const invalidPlaceholders = [
    ["wrong case", "const {{NAME}} = 'hello, my name is {{name}}"],
    ["wrong separator", "import { {{Name}} } from ./{{name_kebab}}.js"],
    ["misspelling of real placeholder", "const {{mane}} = new {{Name}}()"],
    [
      "spaces inside the braces",
      "import { {{Name}} } from ./{{name kebab}}.js",
    ],
  ];

  it.each(invalidPlaceholders)(
    "throws on unknown placeholders: %s",
    (_desc, template) => {
      expect(() => render(template, names)).toThrow(/Unknown placeholder/);
    },
  );
});
