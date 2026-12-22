import { createFileRoute } from "@tanstack/react-router";

import { ChangePasswordPage } from "@/pages/auth/change-password/change-password-page";

export const Route = createFileRoute("/auth/change-password")({
  component: ChangePasswordPage,
});
