import { describe, it, expect } from "vitest";
import { render } from "./render.js";
import { toNames } from "./names.js";

describe("render", () => {
  it("returns template without placeholder unchanged", () => {
    const template = `export const something = () => {}`;
    expect(render(template, toNames("boards"))).toBe(template);
  });

  it("returns template with all {{name}} becomes the camel-case name", () => {
    const template = `export const {{name}} = () => { return { name: 'new {{name}}' } }`;
    const names = {
      camel: "board",
      pascal: "Board",
      kebab: "board",
    };
    expect(render(template, names)).toBe(
      `export const board = () => { return { name: 'new board' } }`,
    );
  });

  it("returns template with all placeholders replaced with their respective casings", () => {
    const template = `import { {{Name}} } from "./{{name-kebab}}";

export const {{name}} = new {{Name}}();`;
    const names = {
      camel: "board",
      pascal: "Board",
      kebab: "board",
    };
    expect(render(template, names)).toBe(`import { Board } from "./board";

export const board = new Board();`);
  });
});
