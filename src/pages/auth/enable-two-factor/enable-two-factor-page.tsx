import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

import { enableTwoFactorSchema } from "@/app/validation/auth/enable-two-factor.schema";
import { enableTwoFactor } from "@/app/api/services/auth/two-factor.service";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function EnableTwoFactorPage() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPasssword, setConfirmPasssword] = useState("");
  const [hint, setHint] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = enableTwoFactorSchema.safeParse({
      password,
      confirmPasssword,
      hint,
      recoveryEmail,
    });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await enableTwoFactor(validation.data);

      if (result.isOK) {
        await navigate({
          to: "/auth/verify-otp",
          search: { purpose: "enable_2fa" },
        });
      } else {
        setMessage(result.error.displayMessage);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ShieldCheck className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Enable Two-Factor Authentication
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Set your two-factor password and recovery email.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="password">Two-factor password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPasssword">Confirm password</Label>
              <Input
                id="confirmPasssword"
                type="password"
                autoComplete="new-password"
                value={confirmPasssword}
                onChange={(event) => setConfirmPasssword(event.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hint">Password hint</Label>
              <Input
                id="hint"
                value={hint}
                onChange={(event) => setHint(event.target.value)}
                maxLength={100}
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="recoveryEmail">Recovery email</Label>
              <Input
                id="recoveryEmail"
                type="email"
                autoComplete="email"
                value={recoveryEmail}
                onChange={(event) => setRecoveryEmail(event.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Please wait..." : "Enable 2FA"}
            </Button>
          </form>

          {message && (
            <p
              role="status"
              aria-live="polite"
              className="mt-4 text-center text-sm text-muted-foreground"
            >
              {message}
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
