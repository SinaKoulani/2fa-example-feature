import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { ResetPasswordRouteComponent } from "@/routes/components/-reset-password-route-component";

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: z.object({
    token: z.string().trim().optional(),
  }),
  component: ResetPasswordRouteComponent,
});
