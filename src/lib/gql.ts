import { GraphQLClient, type GraphQLResponse, type RequestDocument } from "graphql-request";
import { backendUrl } from "$lib/storages";
import { auth } from "$lib/auth";
import { UploadUserAvatar } from "$lib/api/queries";
import axios from "axios";

class GQLClient extends GraphQLClient {
  constructor() {
    super(backendUrl + "/graphql");
  }

  async request_authed(
    document: RequestDocument,
    variables?: object | undefined,
    requestHeaders: [string, string][] = []
  ): Promise<GraphQLResponse> {
    requestHeaders.push(["Authorization", `Bearer ${await auth.getAT()}`]);
    return await super.request(document, variables, requestHeaders);
  }

  async request_with_file(
    document: RequestDocument,
    variables: object | undefined,
    file: File,
  ): Promise<GraphQLResponse> {
    const formData = new FormData();
    formData.append(
      "operations",
      JSON.stringify({
        query: document,
        variables: variables,
      })
    );
    formData.append("map", JSON.stringify({ "0": ["variables.file"] }));
    formData.append("0", file);

    return await axios.post(backendUrl + "/graphql", formData, {
      headers: {
        "GraphQL-preflight": 1,
        Authorization: `Bearer ${await auth.getAT()}`
      }
    });
  }
}

export const gql = new GQLClient();