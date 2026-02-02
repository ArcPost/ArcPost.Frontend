import { GraphQLClient } from "graphql-request";
import { backendUrl } from "$lib/storages";
import { auth } from "$lib/auth";

export const gql = new GraphQLClient(backendUrl + "/api/graphql", {
  headers: {
    Authorization: `Bearer ${await auth.getAT()}`
  }
});
