const WORD_BOUNDARY = /([a-z0-9])([A-Z])/g;

export type Names = {
  camel: string;
  pascal: string;
  kebab: string;
};

export const toNames = (input: string): Names => {
  const words = splitWords(input);

  return {
    camel: words
      .map((word, index) => (index === 0 ? word : capitalize(word)))
      .join(""),
    pascal: words.map(capitalize).join(""),
    kebab: words.join("-"),
  };
};

const capitalize = (word: string): string => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

const splitWords = (input: string): string[] => {
  return input
    .replace(WORD_BOUNDARY, "$1-$2")
    .split(/[-_]/)
    .map((word) => word.toLowerCase());
};
