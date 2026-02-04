import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema } from "../routes/auth/[authParam=auth]/schema";

export interface IUserData {
  id: string,
  userName: string,
  avatarUrl: string,
  nickName: string,
  description: string,

}

export interface IUserDataDetails extends IUserData {
  createdAt: string,
  following: string[],
  followers: string[],
}

export interface LoginDataType {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiry: string;
  refreshTokenExpiry: string;
}

export interface IUserSettings {
  avatarUrl: string;
  nickName: string;
  email: string;
  description: string;
  contentPreferences: ("EXPLICIT" | "PHOTOSENSITIVE")[];
}

export interface FollowUserResponse {
  isSuccess: boolean;
  currentFollowersCount: number;
  isFollowing: boolean;
}