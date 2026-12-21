import { createFileRoute } from "@tanstack/react-router";

import { TwoFactorPage } from "@/pages/auth/two-factor/two-factor-page";

export const Route = createFileRoute("/auth/two-factor")({
  component: TwoFactorPage,
});
