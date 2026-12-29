import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { VerifyOtpPage } from "@/pages/auth/verify-otp/verify-otp-page";

export const Route = createFileRoute("/auth/verify-otp")({
  validateSearch: z.object({
    purpose: z.enum(["enable_2fa", "change_recovery_email"]),
  }),
  component: VerifyOtpPage,
});
