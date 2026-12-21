import { authMock } from "./auth.mock";

import type { AuthProvider } from "../services/auth/auth.provider";

export const mockAuthProvider: AuthProvider = {
  async requestPasswordReset(email) {
    return email === authMock.resetPassword.email
      ? undefined
      : Promise.reject(new Error("Email not found"));
  },

  async verifyOtp(code) {
    return code === authMock.otp.code;
  },

  async resendOtp() {
    return;
  },

  async verifyTwoFactor(code) {
    return authMock.twoFactor.enabled && code === authMock.twoFactor.code;
  },
};
