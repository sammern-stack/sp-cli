import type { Names } from "./names.js";

const PLACEHOLDER = /{{([a-z]+)}}/i;

export const render = (template: string, names: Names) => {
  if (!PLACEHOLDER.test(template)) return template;
  return template
};
