import { httpRequest } from "../../http/http.helper";
import type { MessageResponse } from "../../types/api-response.type";

export type EmailOtpPurpose = "enable_2fa" | "change_recovery_email";

export type EnableTwoFactorInput = {
  password: string;
  confirmPasssword: string;
  hint: string;
  recoveryEmail: string;
};

export type ChangeTwoFactorPasswordInput = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

export type ChangeRecoveryEmailInput = {
  password: string;
  newRecoveryEmail: string;
};

/**
 * Starts the two-factor authentication setup process.
 */
export async function enableTwoFactor(data: EnableTwoFactorInput) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/2fa/enable",
    data,
  });
}

/**
 * Verifies an email OTP for a two-factor operation.
 */
export async function verifyEmailOtp(purpose: EmailOtpPurpose, code: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: `/auth/2fa/email/${purpose}/verify`,
    data: { code },
  });
}

/**
 * Verifies the two-factor authentication password.
 */
export async function verifyTwoFactorPassword(password: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/2fa/password/verify",
    data: { password },
  });
}

/**
 * Changes the two-factor authentication password.
 */
export async function changeTwoFactorPassword(
  data: ChangeTwoFactorPasswordInput,
) {
  return httpRequest<MessageResponse>({
    method: "PATCH",
    url: "/auth/2fa/password",
    data,
  });
}

/**
 * Starts the recovery email change process.
 */
export async function changeRecoveryEmail(data: ChangeRecoveryEmailInput) {
  return httpRequest<MessageResponse>({
    method: "PATCH",
    url: "/auth/2fa/recovery-email",
    data,
  });
}

/**
 * Disables two-factor authentication.
 */
export async function disableTwoFactor(password: string) {
  return httpRequest<MessageResponse>({
    method: "DELETE",
    url: "/auth/2fa",
    data: { password },
  });
}
