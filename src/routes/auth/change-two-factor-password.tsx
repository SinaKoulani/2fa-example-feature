import { createFileRoute } from "@tanstack/react-router";
import { ChangeTwoFactorPasswordPage } from "@/pages/auth/change-two-factor-password/change-two-factor-password-page";

export const Route = createFileRoute("/auth/change-two-factor-password")({
  component: ChangeTwoFactorPasswordPage,
});
