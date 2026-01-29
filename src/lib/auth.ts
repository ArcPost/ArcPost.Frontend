import { writable } from "svelte/store";
import { browser } from "$app/environment";
import { api } from "$lib/axios";

export const user = writable(null);

// Auth actions
export const auth = {
  async login() {
    const response = await api.post("/auth/login");

  },

  async register(username: string, password: string, email: string) {
    const response = await api.post("/auth/register", {
      username, password, email,
      callbackUrl: location.origin + "/auth/vertify"
    });

    if (response.status !== 200) {

    }
  }
};
