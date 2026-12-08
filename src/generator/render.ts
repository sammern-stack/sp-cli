import type { Names } from "./names.js";

const PLACEHOLDER = /\{\{([^\}]+)\}\}/g;

const PLACEHOLDER_TO_CASING: Record<string, keyof Names> = {
  name: "camel",
  Name: "pascal",
  "name-kebab": "kebab",
};
const ALLOWED_PLACEHOLDERS = Object.keys(PLACEHOLDER_TO_CASING).join(", ")

export const render = (template: string, names: Names): string => {
  return template.replace(PLACEHOLDER, (match, placeholder: string) => {
    const casing = PLACEHOLDER_TO_CASING[placeholder];
    if (casing === undefined) {
      throw new Error(`Unknown placeholder: ${placeholder}, valid ones are: ${ALLOWED_PLACEHOLDERS}`)
    }
    return names[casing];
  });
};
