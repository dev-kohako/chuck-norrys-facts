import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { resolvers } from "./resolvers";
import { typeDefs } from "./schemas";
import { env } from "./zod/env";

const server = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: true,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: env.PORT, host: env.HOST },
});

console.log(`🚀 Servidor GraphQL rodando em ${url}`);
