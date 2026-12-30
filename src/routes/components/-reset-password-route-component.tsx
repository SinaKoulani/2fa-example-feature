import { Route } from "@/routes/auth/reset-password";
import { ResetPasswordPage } from "@/pages/auth/reset-password/reset-password-page";

export function ResetPasswordRouteComponent() {
  const { token } = Route.useSearch();

  return <ResetPasswordPage token={token} />;
}
