import { httpRequest } from "../../http/http.helper";

type MessageResponse = {
  message: string;
};
/**
 * Request a password reset email for the given email address.
 */
export async function forgotPassword(email: string) {
  const response = await httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/forgot-password",
    data: { email },
  });
  return response;
}

/**
 *Resets the user's password using the reset token received by email.
 */
export async function resetPassword(token: string, password: string) {
  const response = await httpRequest<MessageResponse>({
    method: "POST",
    url: "/auth/reset-password",
    data: { token, password },
  });
  return response;
}
