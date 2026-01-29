import { message, superValidate, fail, setError } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import { formSchema, loginSchema, registerSchema, resetPasswordSchema } from "./schema";
import type { Actions } from "./$types";
import { page } from "$app/state";

export const load = async () => {
  const form = await superValidate(zod4(formSchema));
  const loginForm = await superValidate(zod4(loginSchema));
  const registerForm = await superValidate(zod4(registerSchema));
  const forgotForm = await superValidate(zod4(resetPasswordSchema));

  return { form, loginForm, registerForm, forgotForm };
};

export const actions = {
  login: async ({ request }) => {
    console.log(request);
    const loginForm = await superValidate(request, zod4(loginSchema));

    console.log(loginForm);

    if (!loginForm.valid) return fail(400, { loginForm });

    // TODO: Login user
    return message(loginForm, "Login form submitted");
  },

  register: async ({ request }) => {
    const registerForm = await superValidate(request, zod4(registerSchema));

    if (!registerForm.valid) return fail(400, { registerForm });

    if (registerForm.data.password !== registerForm.data.confirmPassword) {
      return setError(registerForm, "confirmPassword", "Password didn't match");
    }

    // TODO: Register user
    return message(registerForm, "Register form submitted");
  },

  forgot: async ({ request }) => {
    const forgotForm = await superValidate(request, zod4(resetPasswordSchema));

    if (!forgotForm.valid) return fail(400, { forgotForm });

    // TODO: Register user
    return message(forgotForm, "Reset form submitted");
  }

} satisfies Actions;
