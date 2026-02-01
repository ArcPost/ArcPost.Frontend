import { GraphQLClient } from "graphql-request";
import { backendUrl } from "$lib/storages";

export const gql = new GraphQLClient(backendUrl + "/api/graphql");
