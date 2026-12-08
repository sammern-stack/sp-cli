import type { Names } from "./names.js";

const PLACEHOLDER = /\{\{([^\}]+)\}\}/g;

const placeholders: Record<string, keyof Names> = {
  name: "camel",
  Name: "pascal",
  "name-kebab": "kebab",
};

export const render = (template: string, names: Names): string => {
  return template.replace(PLACEHOLDER, (match, placeholder) => {
    const value = placeholders[placeholder];
    if (value === undefined) return match;
    return names[value];
  });
};
