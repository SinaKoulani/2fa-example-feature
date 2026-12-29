import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CheckCircle2, MailCheck, ShieldCheck } from "lucide-react";

import { otpSchema } from "@/app/validation/auth/otp.schema";
import { verifyEmailOtp } from "@/app/api/services/auth/two-factor.service";
import { Route } from "@/routes/auth/verify-otp";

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

export function VerifyOtpPage() {
  const { purpose } = Route.useSearch();
  const navigate = useNavigate();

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
      const result = await verifyEmailOtp(purpose, validation.data.code);

      if (result.isOK) {
        setIsVerified(true);
        setMessage(result.data.message);
        setCode("");
      } else {
        setMessage(result.error.displayMessage);
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const successTitle =
    purpose === "enable_2fa"
      ? "Two-Factor Authentication Enabled"
      : "Recovery Email Updated";

  const successDescription =
    purpose === "enable_2fa"
      ? "Your account is now protected with two-factor authentication."
      : "Your recovery email has been successfully updated.";

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-3 text-center">
          <div
            className={`mx-auto flex size-12 items-center justify-center rounded-full ${
              isVerified
                ? "bg-green-500/10 text-green-600"
                : "bg-primary/10 text-primary"
            }`}
          >
            {isVerified ? (
              <CheckCircle2 className="size-6" />
            ) : (
              <MailCheck className="size-6" />
            )}
          </div>

          <CardTitle className="text-2xl font-semibold">
            {isVerified ? successTitle : "Verify your email"}
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            {isVerified
              ? successDescription
              : "Enter the 6-digit verification code sent to your email address."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {isVerified ? (
            <>
              <p
                role="status"
                aria-live="polite"
                className="text-center text-sm text-muted-foreground"
              >
                {message}
              </p>

              <Button
                className="w-full"
                onClick={() => navigate({ to: "/auth/two-factor" })}
              >
                <ShieldCheck className="mr-2 size-4" />
                Back to Two-Factor Settings
              </Button>
            </>
          ) : (
            <>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label htmlFor="otp">Verification code</Label>

                  <Input
                    id="otp"
                    name="otp"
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
                    disabled={isLoading}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Please wait..." : "Verify email"}
                </Button>
              </form>

              {message && (
                <p
                  role="alert"
                  aria-live="polite"
                  className="text-center text-sm text-destructive"
                >
                  {message}
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
