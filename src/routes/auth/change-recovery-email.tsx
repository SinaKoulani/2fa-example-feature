import { createFileRoute } from "@tanstack/react-router";

import { ChangeRecoveryEmailPage } from "@/pages/auth/change-recovery-email/change-recovery-email-page";

export const Route = createFileRoute("/auth/change-recovery-email")({
  component: ChangeRecoveryEmailPage,
});
