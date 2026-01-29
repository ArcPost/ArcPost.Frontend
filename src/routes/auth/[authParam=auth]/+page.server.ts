import { message, superValidate, fail, setError } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema, loginSchema, registerSchema, resetPasswordSchema } from "./schema";
import type { Actions } from "./$types";
import axios, { AxiosError } from "axios";
import { error, redirect } from "@sveltejs/kit";
import { backendUrl, ORIGIN } from "$lib/storages";

interface LoginDataType {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiry: string;
  refreshTokenExpiry: string;
}

export const load = async () => {
  const form = await superValidate(zod4(formSchema));
  const loginForm = await superValidate(zod4(loginSchema));
  const registerForm = await superValidate(zod4(registerSchema));
  const forgotForm = await superValidate(zod4(resetPasswordSchema));

  return { form, loginForm, registerForm, forgotForm };
};

export const actions = {
  login: async ({ request, cookies }) => {
    const loginForm = await superValidate(request, zod4(loginSchema));

    if (!loginForm.valid) return fail(400, { loginForm });

    try {
      const responses = await axios.post(backendUrl + "/api/auth/login", {
        user: loginForm.data.email,
        password: loginForm.data.password
      });
      if (responses.status === 200) {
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
        return redirect(302, "/");
      } else {
        return error(500, { message: "Failed to login" });
      }
    } catch (e) {
      if (e instanceof AxiosError) {
        const code = e?.response?.data?.code;
        if (code === "InvalidCredentials") {
          setError(loginForm, "email", "Invalid email or password");
          setError(loginForm, "password", "Invalid email or password");
          return fail(401, { loginForm, message: "Invalid email or password" });
        }
      }
      return error(500, { message: "Failed to login" });
    }
  },

  register: async ({ request }) => {
    const registerForm = await superValidate(request, zod4(registerSchema));

    if (!registerForm.valid) return fail(400, { registerForm });

    if (registerForm.data.password !== registerForm.data.confirmPassword) {
      return setError(registerForm, "confirmPassword", "Password didn't match");
    }

    try {
      const responses = await axios.post(backendUrl + "/api/auth/register", {
        ...registerForm.data,
        callbackUrl: ORIGIN + "/auth/vertify"
      });
      console.log(responses);

      return message(registerForm, "Register form submitted");
    } catch (e) {
      console.error(e);
      return error(500, { message: "Failed to register" });
    }
  },

  forgot: async ({ request }) => {
    const forgotForm = await superValidate(request, zod4(resetPasswordSchema));

    if (!forgotForm.valid) return fail(400, { forgotForm });

    // TODO: Register user
    return message(forgotForm, "Reset form submitted");
  }
} satisfies Actions;
