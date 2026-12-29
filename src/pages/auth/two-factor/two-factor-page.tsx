import { Link } from "@tanstack/react-router";
import { KeyRound, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const actions = [
  {
    title: "Enable Two-Factor Authentication",
    description: "Set up two-factor authentication for your account.",
    to: "/auth/enable-two-factor",
    icon: ShieldCheck,
  },
  {
    title: "Change Two-Factor Password",
    description: "Update your current two-factor authentication password.",
    to: "/auth/change-two-factor-password",
    icon: LockKeyhole,
  },
  {
    title: "Change Recovery Email",
    description: "Update the email address used for recovery.",
    to: "/auth/change-recovery-email",
    icon: Mail,
  },
] as const;

export function TwoFactorPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <KeyRound className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Two-Factor Authentication
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Manage your two-factor authentication settings.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          {actions.map(({ title, description, to, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-4 rounded-lg border p-4 transition-colors hover:bg-muted"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-medium">{title}</p>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
