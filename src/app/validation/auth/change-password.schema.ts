import { z } from "zod";

export const changePasswordSchema = z
  .object({
    password: z.string().min(8, "password must be at least 8 char long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "password do not match",
    path: ["confirmPassword"],
  });

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
