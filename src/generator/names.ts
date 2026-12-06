export type Names = {
  camel: string;
  pascal: string;
  kebab: string;
};

export const toNames = (input: string): Names => {
  return {
    camel: input,
    pascal: capitalize(input),
    kebab: input,
  };
};

const capitalize = (word: string): string => {
  return word.charAt(0).toUpperCase + word.slice(1);
};
