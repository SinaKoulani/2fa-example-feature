import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { MailPlus } from "lucide-react";

import { changeRecoveryEmailSchema } from "@/app/validation/auth/change-recovery-email.schema";
import { changeRecoveryEmail } from "@/app/api/services/auth/two-factor.service";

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

export function ChangeRecoveryEmailPage() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [newRecoveryEmail, setNewRecoveryEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = changeRecoveryEmailSchema.safeParse({
      password,
      newRecoveryEmail,
    });

    if (!validation.success) {
      setMessage(validation.error.issues[0].message);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const result = await changeRecoveryEmail(validation.data);

      if (result.isOK) {
        await navigate({
          to: "/auth/verify-otp",
          search: { purpose: "change_recovery_email" },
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
            <MailPlus className="size-6" />
          </div>

          <CardTitle className="text-2xl font-semibold">
            Change Recovery Email
          </CardTitle>

          <CardDescription className="text-sm leading-6">
            Verify your two-factor password and enter your new recovery email. A
            verification code will be sent to the new address.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="password">Two-factor password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="newRecoveryEmail">New recovery email</Label>
              <Input
                id="newRecoveryEmail"
                type="email"
                autoComplete="email"
                value={newRecoveryEmail}
                onChange={(event) => setNewRecoveryEmail(event.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Please wait..." : "Continue"}
            </Button>
          </form>

          {message && (
            <p
              role="alert"
              className="mt-4 text-center text-sm text-destructive"
            >
              {message}
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
