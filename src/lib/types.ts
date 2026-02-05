import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema } from "../routes/auth/[authParam=auth]/schema";
import type { Entry } from "@zip.js/zip.js";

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

export interface IIndex {
  directory: string;
  identifier: string;
  settingsFile: string;
  type: "level";
}

export type IIndexFile = IIndex[];

export interface ISettingsFile {
  lastOpenedChartPath: string;
  charts: Chart[];
}

export interface Chart {
  chartPath: string;
  audioPath: string;
  jacketPath: string;
  baseBpm: number;
  bpmText: number;
  syncBaseBpm: boolean;
  backgroundPath: string;
  title: string;
  composer: string;
  charter: string;
  alias: string;
  illustrator: string;
  difficulty: string;
  difficultyColor: string;
  skin: Skin;
  colors: Colors;
  lastWorkingTiming: number;
  previewEnd: number;
  index: number;
}

export interface Skin {
  side: string;
  particle: string;
  accent: string;
}

export interface Colors {
  trace: string;
  shadow: string;
  arc: string[];
  arcLow: string[];
}

export type IClasses = "NORMAL" | "SPECIAL" | "NOT_ARCAEA";

export interface IChartMetadata {
  index: number;
  chartMetadata: {
    classifier: IClasses;
    previewUrl: string;
    isHidden: boolean;
  };
}

export type ISongGenre = "OTHERS" | "POP" | "VOCALOID" | "TOU_HOU" | "RHYTHM_GAMES" | "GAMES_OST";

export interface IProjectMetadata {
  genre: ISongGenre;
  chartShowIndex: number;
  searchTags: string;
  source: string;
  title: string;
}

export interface IUploadChart {
  orgFile: File;
  indexFile: IIndex;
  settingsFile: ISettingsFile;
  jacket?: Entry;
  metaData: IProjectMetadata;
  chartsMetadata: IChartMetadata[];
}