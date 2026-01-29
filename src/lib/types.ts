import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema } from "../routes/auth/[authParam=auth]/schema";

export interface User {
  id: string,
  username: string,
  email: string,
}

export interface LoginDataType {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiry: string;
  refreshTokenExpiry: string;
}