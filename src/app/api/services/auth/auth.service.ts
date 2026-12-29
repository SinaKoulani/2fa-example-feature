import { httpRequest } from "../../http/http.helper";

type MessageResponse = {
  message: string;
};

export type EmailOtpPurpose = "enable_2fa" | "change_recovery_email";

/**
 * Requests a password reset email for the given email address.
 *
 * @param email - The user's email address.
 * @returns The API response.
 */
export async function forgotPassword(email: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/forgot-password",
    data: { email },
  });
}

/**
 * Resets the user's password using the reset token.
 *
 * @param token - The password reset token.
 * @param password - The new password.
 * @returns The API response.
 */
export async function resetPassword(token: string, password: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/reset-password",
    data: { token, password },
  });
}

/**
 * Verifies the user's two-factor authentication password.
 *
 * @param password - The submitted two-factor password.
 * @returns The API response.
 */
export async function verifyTwoFactorPassword(password: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/2fa/password/verify",
    data: { password },
  });
}

/**
 * Verifies an email OTP for a specific two-factor operation.
 *
 * @param purpose - The purpose of the email OTP verification.
 * @param code - The six-digit verification code.
 * @returns The API response.
 */
export async function verifyEmailOtp(purpose: EmailOtpPurpose, code: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: `/auth/2fa/email/${purpose}/verify`,
    data: { code },
  });
}

export type EnableTwoFactorInput = {
  password: string;
  confirmPasssword: string;
  hint: string;
  recoveryEmail: string;
};

/**
 * Starts the two-factor authentication setup process.
 *
 * The backend sends a verification code to the recovery email.
 *
 * @param data - Two-factor setup information.
 * @returns The API response.
 */
export async function enableTwoFactor(data: EnableTwoFactorInput) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/2fa/enable",
    data,
  });
}
