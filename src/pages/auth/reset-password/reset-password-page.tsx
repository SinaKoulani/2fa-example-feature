import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";

import { resetPassword } from "@/app/api/services/auth/auth.service";
import { resetPasswordFormSchema } from "@/app/validation/auth/reset-password-form.schema";
import { Route } from "@/routes/auth/reset-password";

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

export function ResetPasswordPage() {
  const { token } = Route.useSearch();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = resetPasswordFormSchema.safeParse({
      password,
      confirmPassword,
    });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    if (!token) {
      setMessage("Invalid or missing reset token.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await resetPassword(token, validation.data.password);

      if (result.isOK) {
        setIsSubmitted(true);
        setMessage(result.data.message);
      } else {
        setMessage(result.error.displayMessage);
      }
    } catch {
      setMessage("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <LockKeyhole className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Reset your password
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Enter and confirm your new password below.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="password">New password</Label>

              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                disabled={isLoading || isSubmitted}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>

              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                required
                disabled={isLoading || isSubmitted}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || isSubmitted}
            >
              {isLoading ? "Please wait..." : "Reset password"}
            </Button>
          </form>

          {message && (
            <p
              role="status"
              aria-live="polite"
              className="text-center text-sm text-muted-foreground"
            >
              {message}
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
