import { z } from "zod";

export const enableTwoFactorSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters.")
      .max(32, "Password must not exceed 32 characters."),

    confirmPasssword: z
      .string()
      .min(8, "Password confirmation must be at least 8 characters.")
      .max(32, "Password confirmation must not exceed 32 characters."),

    hint: z.string().max(100, "Hint must not exceed 100 characters."),

    recoveryEmail: z
      .string()
      .email("Please enter a valid recovery email address."),
  })
  .refine((data) => data.password === data.confirmPasssword, {
    message: "Passwords do not match.",
    path: ["confirmPasssword"],
  });

export type EnableTwoFactorFormData = z.infer<typeof enableTwoFactorSchema>;
