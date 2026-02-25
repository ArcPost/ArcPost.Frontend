// lib/auth.ts
import { writable, type Readable } from "svelte/store";
import { browser } from "$app/environment";
import { goto } from "$app/navigation";
import Cookies from "js-cookie";
import axios from "axios";
import { backendUrl, userData } from "$lib/storages";
import type { IUserData, LoginDataType } from "$lib/types";
import { saveCookies } from "$lib/utils";
import axiosInstance from "$lib/axiosInstance";
import { gql } from "$lib/gql";
import { UserData } from "$lib/api/queries";

// Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  roles?: string[];
  // Add other user properties as needed
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  name: string;
  [key: string]: any;
}

class AuthService {
  private static instance: AuthService;

  private _user = writable<User | null>(null);
  private _isAuthenticated = writable<boolean>(false);
  private _isLoading = writable<boolean>(true);

  public readonly user: Readable<User | null>;
  public readonly isAuthenticated: Readable<boolean>;
  public readonly isLoading: Readable<boolean>;

  // request to go
  private refreshPromise: Promise<boolean> | null = null;

  private constructor() {
    this.user = { subscribe: this._user.subscribe };
    this.isAuthenticated = { subscribe: this._isAuthenticated.subscribe };
    this.isLoading = { subscribe: this._isLoading.subscribe };
  }

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  public async loginWithToken(
    accessToken: string,
    accessTokenExpiry: string,
    refreshRoken: string,
    refreshTokenExpiry: string
  ): Promise<boolean> {
    Cookies.set("_arcpost_at", accessToken, {
      path: "/",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(accessTokenExpiry)
    });
    Cookies.set("_arcpost_rt", refreshRoken, {
      path: "/",
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      expires: new Date(refreshTokenExpiry)
    });
    return await this.initialize();
  }

  private async refreshToken(): Promise<boolean> {
    // Check if have rt
    console.log("refreshing at");
    const rt = Cookies.get("_arcpost_rt");
    console.log("rt:", rt);
    if (!rt) {
      // no rt
      return false;
    }

    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = (async () => {
      try {
        const response = await axios.post(backendUrl + "/auth/refresh", {
          refreshToken: rt,
          isPersistent: true
        });

        if (response.status === 200) {
          const loginData: LoginDataType = response.data as LoginDataType;

          Cookies.set("_arcpost_at", loginData.accessToken, {
            path: "/",
            httpOnly: false,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            expires: new Date(loginData.accessTokenExpiry)
          });

          return true;
        }

        await this._logout();
        return false;
      } catch (error) {
        console.error("Token refresh failed:", error);
        await this._logout();
        return false;
      } finally {
        this.refreshPromise = null;
      }
    })();

    return this.refreshPromise;
  }

  public async initialize(): Promise<boolean> {
    if (!browser) {
      this._isLoading.set(false);
      return false;
    }

    console.log("initing")

    let authed = false;
    const response = await axiosInstance.get("/auth/info");
    console.log(response);;
    if (response.status === 200) {
      const userData = response.data as User;
      this._user.set(userData);
      authed = true;
    } else {
      console.error("Auth initialization failed: ");
      this._user.set(null);
      authed = false;
    }
    this._isAuthenticated.set(authed);
    this._isLoading.set(false);

    // get user data
    if (authed) {
      gql.request_authed(UserData).then((data) => {
        userData.set(data.currentUser as IUserData);
      });
    }

    return authed;
  }

  private async _logout(): Promise<void> {
    console.log("Logging out");
    try {
      // TODO logout fetch
    } catch (error) {
      console.error("Logout API call failed:", error);
    } finally {
      this._user.set(null);
      this._isAuthenticated.set(false);
      Cookies.remove("_arcpost_at");
      Cookies.remove("_arcpost_rt");
    }
  }

  public logout = this._logout;

  public getCurrentUser(): User | null {
    let userData: User | null = null;
    this._user.subscribe((u) => {
      userData = u;
    })();
    return userData;
  }

  public updateUser(updates: Partial<User>): void {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      this._user.set({ ...currentUser, ...updates });
    }
  }

  public reset(): void {
    this._user.set(null);
    this._isAuthenticated.set(false);
    this._isLoading.set(true);
  }

  async getAT() {
    let AT: string | undefined = Cookies.get("_arcpost_at");
    if (!AT) {
      const success = await this.refreshToken();
      if (success) {
        AT = Cookies.get("_arcpost_at");
      } else {
        AT = undefined;
      }
    }
    return AT;
  }
}


export const auth = AuthService.getInstance();
export const { user, isAuthenticated, isLoading } = auth;