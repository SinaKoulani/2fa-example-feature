import { createFileRoute } from "@tanstack/react-router";

import { EnableTwoFactorPage } from "@/pages/auth/enable-two-factor/enable-two-factor-page";

export const Route = createFileRoute("/auth/enable-two-factor")({
  component: EnableTwoFactorPage,
});
