import { writable } from "svelte/store";

export const ORIGIN = import.meta.env.ORIGIN || "https://localhost:5173";
export const backendUrl = import.meta.env.API_ENDPOINT || "http://localhost:7745";
export const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/;