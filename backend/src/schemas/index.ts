import { gql } from "apollo-server";

export const typeDefs = gql`
  type Joke {
    id: ID!
    value: String!
    categories: [String!]!
    icon_url: String!
    created_at: String!
    updated_at: String!
    url: String!
  }

  type FreeText {
    total: Int!
    joke: Joke
  }

  type Query {
    randomJoke(category: String): Joke!
    getCategories: [String!]!
    getJokeWithFreeText(text: String!): FreeText
  }
`;
