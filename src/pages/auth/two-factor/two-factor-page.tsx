import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";

import { twoFactorSchema } from "@/app/validation/auth/two-factor.schema";
import { verifyTwoFactorPassword } from "@/app/api/services/auth/two-factor.service";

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
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = twoFactorSchema.safeParse({ password });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await verifyTwoFactorPassword(validation.data.password);

      if (result.isOK) {
        setIsVerified(true);
        setMessage(result.data.message);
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
            Two-Factor Authentication
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Enter your two-factor authentication password to continue.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="password">Two-factor password</Label>

              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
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
