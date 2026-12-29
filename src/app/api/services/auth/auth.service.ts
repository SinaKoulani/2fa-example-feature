import { httpRequest } from "../../http/http.helper";

type MessageResponse = {
  message: string;
};

/**
 * Requests a password reset email.
 */
export async function forgotPassword(email: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/forgot-password",
    data: { email },
  });
}

/**
 * Resets the user's password using a reset token.
 */
export async function resetPassword(token: string, password: string) {
  return httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/reset-password",
    data: { token, password },
  });
}
