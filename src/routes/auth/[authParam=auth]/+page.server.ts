import type { Actions } from "./$types";
import { message, superValidate, fail, setError } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema, loginSchema, registerSchema, resetPasswordSchema } from "./schema";
import axios, { AxiosError } from "axios";
import { error } from "@sveltejs/kit";
import { backendUrl, ORIGIN } from "$lib/storages";
import { saveCookies } from "$lib/utils";

export const load = async () => {
  const form = await superValidate(zod4(formSchema));
  const loginForm = await superValidate(zod4(loginSchema));
  const registerForm = await superValidate(zod4(registerSchema));
  const forgotForm = await superValidate(zod4(resetPasswordSchema));

  return { form, loginForm, registerForm, forgotForm };
};

export const actions = {
  login: async ({ request, cookies }): Promise<Actions> => {
    const loginForm = await superValidate(request, zod4(loginSchema));

    if (!loginForm.valid) return fail(400, { loginForm, message: "Invalid form." });

    try {
      const responses = await axios.post(backendUrl + "/api/auth/login", {
        user: loginForm.data.email,
        password: loginForm.data.password,
        isPersistent: true
      });
      console.log(responses);
      if (responses.status === 200) {
        saveCookies(responses, cookies);
        return message(loginForm, "login_success");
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
      console.error(e);
      return error(500, { message: "Failed to login" });
    }
  },

  register: async ({ request }) => {
    console.log(request);

    const registerForm = await superValidate(request, zod4(registerSchema));

    console.log(registerForm.data);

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

    const response = await axios.post(backendUrl + "/api/auth/forgot-password", {
      email: forgotForm.data.email,
      callbackUrl: ORIGIN + "/auth/reset-password"
    });

    if (response.status === 200) {
      return message(forgotForm, "Reset password email sent!");
    } else {
      return fail(500, { message: "Failed to send email" });
    }  },

  resend: async ({ request }) => {
    const resendForm = await superValidate(request, zod4(resetPasswordSchema));

    if (!resendForm.valid) return fail(400, { resendForm });

    const response = await axios.post(backendUrl + "/api/auth/resend-confirmation", {
      email: resendForm.data.email,
      callbackUrl: ORIGIN + "/auth/vertify"
    });

    if (response.status === 200) {
      return message(resendForm, "Confirmation email sent!");
    } else {
      return fail(500, { message: "Failed to send email" });
    }
  }
} satisfies Actions;
