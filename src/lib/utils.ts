import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { message } from "sveltekit-superforms";
import type { LoginDataType } from "$lib/types";
import type { Cookies } from "@sveltejs/kit";
import type { AxiosResponse } from "axios";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, "child"> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, "children"> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };

export function saveCookies(responses: AxiosResponse, cookies: Cookies) {
  const loginData: LoginDataType = responses.data as LoginDataType;
  cookies.set("_arcpost_rt", loginData.refreshToken, {
    path: "/",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(loginData.refreshTokenExpiry)
  });
  cookies.set("_arcpost_at", loginData.accessToken, {
    path: "/",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(loginData.accessTokenExpiry)
  });
}