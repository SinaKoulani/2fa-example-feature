import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";

import { otpSchema } from "@/app/validation/auth/otp.schema";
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

export function TwoFactorPage() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = otpSchema.safeParse({ code });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const isValid = await authService.verifyTwoFactor(validation.data.code);

      if (isValid) {
        setIsVerified(true);
        setMessage("Two-factor authentication successful.");
      } else {
        setMessage("Invalid verification code. Please try again.");
      }
    } catch (error) {
      setMessage(
        error instanceof ApiError
          ? error.displayMessage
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
            <ShieldCheck className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Two-Factor Authentication
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Enter the 6-digit verification code from your authenticator app to
            continue.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="code">Verification code</Label>

              <Input
                id="code"
                name="code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000000"
                maxLength={6}
                pattern="[0-9]{6}"
                value={code}
                onChange={(event) =>
                  setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className="text-center text-xl tracking-[0.5em]"
                required
                disabled={isLoading || isVerified}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || isVerified}
            >
              {isLoading ? "Please wait..." : "Verify and continue"}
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
