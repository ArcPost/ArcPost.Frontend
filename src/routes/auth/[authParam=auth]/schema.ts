import { z } from "zod";

const password = z
  .string()
  .min(8, { message: "Must be at least 8 characters long" })
  .refine((val) => /[a-z]/.test(val), { message: "Must contain at least one lowercase letter" })
  .refine((val) => /[A-Z]/.test(val), { message: "Must contain at least one uppercase letter" })
  .refine((val) => /\d/.test(val), { message: "Must contain at least one number" });

const loginSchema = z.object({
  email: z.email(),
  password,
});

const registerSchema = z
  .object({
    email: z.email(),
    username: z.string().min(3),
    password,
    confirmPassword: password
  })
  .refine((data) => data.password == data.confirmPassword, "Passwords didn't match.");;

const resetPasswordSchema = z.object({
  email: z.email(),
});

const formSchema = z.object({
  email: z.email(),
  username: z.optional(z.string()),
  password: z.optional(password),
  confirmPassword: z.optional(password),
});

export { loginSchema, resetPasswordSchema, registerSchema, formSchema };
