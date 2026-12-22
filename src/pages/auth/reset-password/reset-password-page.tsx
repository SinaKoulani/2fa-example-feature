import { useState, type FormEvent } from "react";
import { ArrowLeft, Mail } from "lucide-react";

import { resetPasswordRequestSchema } from "@/app/validation/auth/reset-password.schema";
import { authService } from "@/app/api/services/auth/auth.config";
import { ApiError } from "@/app/api/errors/api.error";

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
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = resetPasswordRequestSchema.safeParse({ email });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      await authService.requestPasswordReset(validation.data.email);

      setIsSubmitted(true);
      setMessage("Password reset instructions have been sent.");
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
            <Mail className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Forgot your password?
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            No worries! Enter your email address and we'll send you instructions
            to reset your password.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                disabled={isLoading || isSubmitted}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || isSubmitted}
            >
              {isLoading ? "Please wait..." : "Send reset instructions"}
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

          <div className="text-center">
            <Button
              type="button"
              variant="link"
              className="gap-2 text-muted-foreground"
            >
              <ArrowLeft className="size-4" />
              Back to sign in
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
