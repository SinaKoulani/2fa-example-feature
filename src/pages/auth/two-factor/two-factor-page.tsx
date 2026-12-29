import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
  ShieldOff,
} from "lucide-react";

import { disableTwoFactor } from "@/app/api/services/auth/two-factor.service";
import { twoFactorSchema } from "@/app/validation/auth/two-factor.schema";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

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
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleDisable(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = twoFactorSchema.safeParse({ password });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      setIsSuccess(false);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await disableTwoFactor(validation.data.password);

      if (result.isOK) {
        setMessage(result.data.message);
        setIsSuccess(true);
        setPassword("");
      } else {
        setMessage(result.error.displayMessage);
        setIsSuccess(false);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  }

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

        <CardContent className="space-y-6">
          <div className="space-y-3">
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
          </div>

          <div className="space-y-4 rounded-lg border border-destructive/30 p-4">
            <div className="flex items-center gap-3">
              <ShieldOff className="size-5 text-destructive" />
              <h3 className="font-semibold">
                Disable Two-Factor Authentication
              </h3>
            </div>

            <p className="text-sm text-muted-foreground">
              Disabling two-factor authentication will remove your current
              two-factor settings. Enter your current two-factor password to
              continue.
            </p>

            <form className="space-y-3" onSubmit={handleDisable}>
              <div className="space-y-2">
                <Label htmlFor="disable-password">Two-factor password</Label>

                <Input
                  id="disable-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={isLoading}
                  required
                />
              </div>

              <Button
                type="submit"
                variant="destructive"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Please wait..." : "Disable 2FA"}
              </Button>
            </form>

            {message && (
              <p
                role="status"
                aria-live="polite"
                className={`text-sm ${
                  isSuccess ? "text-primary" : "text-destructive"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
