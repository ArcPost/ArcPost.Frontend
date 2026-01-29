import { z } from "zod";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

const registerSchema = z.object({
  email: z.email(),
  username: z.string().min(3),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
});

const resetPasswordSchema = z.object({
  email: z.email(),
});

const formSchema = z.object({
  email: z.email(),
  username: z.optional(z.string()),
  password: z.optional(z.string()),
  confirmPassword: z.optional(z.string())
});

export { loginSchema, resetPasswordSchema, registerSchema, formSchema };
