import type { Names } from "./names.js";

type CASES = 'camel' | 'pascal' | 'kebab'
const PLACEHOLDER: Record<CASES, RegExp> = {
  camel: /\{\{([a-z][a-zA-Z0-9]*)\}\}/g,
  pascal: /\{\{([A-Z][a-zA-Z0-9]*)\}\}/g,
  kebab: /\{\{([a-z]+(?:-[a-z]+))\}\}/g,
}

export const render = (template: string, names: Names): string => {
  return template
    .replace(PLACEHOLDER.camel, names.camel)
    .replace(PLACEHOLDER.pascal, names.pascal)
    .replace(PLACEHOLDER.kebab, names.kebab)
};
