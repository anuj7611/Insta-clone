import { z } from "zod";

const passwordSchema = z.string().min(8).max(50);

export const loginBodySchema = z.object({
  email: z.email(),
  password: passwordSchema,
});

export const registerBodySchema = z.object({
  username: z.string().min(5).max(20),
  email: z.email(),
  password: passwordSchema,
  phoneNo: z.string().length(10).optional(),
  countryCode: z.number().min(1).max(999).optional(),
  fullName: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.email(),
});

export const resetPasswordSchema = z.object({
  newPassword: passwordSchema,
  token: z.string(),
});

export const changePasswordSchema = z.object({
  oldPassword: passwordSchema,
  newPassword: passwordSchema,
});
