import { useState, type FormEvent } from "react";
import { LockKeyhole } from "lucide-react";

import { authService } from "@/app/api/services/auth/auth.config";
import { ApiError } from "@/app/api/errors/api.error";
import { changePasswordSchema } from "@/app/validation/auth/change-password.schema";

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

export function ChangePasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = changePasswordSchema.safeParse({
      password,
      confirmPassword,
    });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    const token = new URLSearchParams(window.location.search).get("token");

    if (!token) {
      setMessage("Invalid or missing reset token.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      await authService.changePassword(token, validation.data.password);

      setIsSubmitted(true);
      setMessage("Your password has been changed successfully.");
    } catch (error) {
      setMessage(
        error instanceof ApiError
          ? error.displayMessage
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      );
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
            Change your password
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Enter your new password below to complete the reset process.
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
                disabled={isLoading || isSubmitted}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm new password</Label>

              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                disabled={isLoading || isSubmitted}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || isSubmitted}
            >
              {isLoading ? "Please wait..." : "Change password"}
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
