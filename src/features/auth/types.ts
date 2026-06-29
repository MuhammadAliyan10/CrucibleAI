import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export type AuthValues = z.infer<typeof authSchema>;

export const verifyEmailSchema = z.object({
  code: z.string().min(6, "Code must be 6 characters").max(6, "Code must be 6 characters"),
});

export type VerifyEmailValues = z.infer<typeof verifyEmailSchema>;
