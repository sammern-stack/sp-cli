import { describe, it, expect } from "vitest";
import { render } from "./render.js";
import { toNames } from "./names.js";

describe("render", () => {
  it("returns template without placeholder unchanged", () => {
    const template = `export const something = () => {}`;
    expect(render(template, toNames("boards"))).toBe(template);
  });
});
