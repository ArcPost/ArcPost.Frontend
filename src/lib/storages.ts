import { type Writable, writable } from "svelte/store";
import type { IUserData, IUserSettings } from "$lib/types";

export const ORIGIN = import.meta.env.ORIGIN || "https://localhost:5173";
export const backendUrl = import.meta.env.API_ENDPOINT || "http://localhost:7745/api";
export const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/;

export const blurClasses =
  "bg-neutral-600/40 backdrop-blur-sm shadow-lg rounded-xl border border-neutral-300/20";
export const genres = ["RHYTHM_GAMES", "VOCALOID", "TOU_HOU", "GAMES_OST", "POP", "OTHERS"];
export const classes = ["NORMAL", "SPECIAL", "NOT_ARCAEA"]

export const userData: Writable<IUserData | null> = writable(null);
export const userSettings: Writable<IUserSettings | null> = writable(null);