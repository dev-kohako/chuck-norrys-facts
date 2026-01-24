import { getJokeCategories, getJokeWithFreeText, getRandomJoke } from "../controllers";

export const resolvers = {
  Query: {
    randomJoke: async (_parent: unknown, args: { category?: string }) => {
      return getRandomJoke(args.category);
    },
    getCategories: async (_parent: unknown) => {
      return getJokeCategories();
    },
    getJokeWithFreeText: async (_parent: unknown, args: { text: string }) => {
      return getJokeWithFreeText(args.text);
    },
  },
};