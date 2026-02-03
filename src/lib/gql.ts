import { GraphQLClient, type GraphQLResponse, type RequestDocument } from "graphql-request";
import { backendUrl } from "$lib/storages";
import { auth } from "$lib/auth";

class GQLClient extends GraphQLClient {
  constructor() {
    super(backendUrl + "/api/graphql");
  }

  async request_authed(
    document: RequestDocument,
    variables? : object | undefined,
    requestHeaders : [string, string][] = [],
  ): Promise<GraphQLResponse> {
    requestHeaders.push(["Authorization", `Bearer ${await auth.getAT()}`]);
    return await super.request(document, variables, requestHeaders);
  }
}

export const gql = new GQLClient();