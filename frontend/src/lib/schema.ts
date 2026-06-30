import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
  fullname: z.string().min(3, "fullname must be atleast 3 characters"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
