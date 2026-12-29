import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ResetPasswordPage } from "@/pages/auth/reset-password/reset-password-page";

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: z.object({
    token: z.string().trim().optional(),
  }),
  component: ResetPasswordPage,
});
