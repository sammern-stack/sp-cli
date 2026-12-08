import type { Names } from "./names.js";

const PLACEHOLDER = /\{\{([a-zA-Z-]+)\}\}/g;

const PLACEHOLDER_TO_CASTING: Record<string, keyof Names> = {
  name: "camel",
  Name: "pascal",
  "name-kebab": "kebab",
};

export const render = (template: string, names: Names): string => {
  return template.replace(PLACEHOLDER, (match, placeholder: string) => {
    const casing = PLACEHOLDER_TO_CASTING[placeholder];
    if (value === undefined) return match;
    return names[casing];
  });
};
