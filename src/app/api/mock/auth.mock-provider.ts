import { authMock } from "./auth.mock";

import type { AuthProvider } from "../services/auth/auth.provider";

// OTP state
let otpExpiresAt = Date.now() + authMock.otp.expiresIn * 1000;
let otpAttempts = 0;
let isOtpVerified = false;

// Password reset state
let resetTokenExpiresAt = 0;

export const mockAuthProvider: AuthProvider = {
  async requestPasswordReset(email) {
    if (email !== authMock.resetPassword.email) {
      throw new Error("Email not found");
    }

    resetTokenExpiresAt = Date.now() + authMock.resetPassword.expiresIn * 1000;
  },

  async changePassword(token, newPassword) {
    if (token !== authMock.resetPassword.token) {
      throw new Error("Invalid reset token");
    }

    if (Date.now() > resetTokenExpiresAt || resetTokenExpiresAt === 0) {
      throw new Error("Reset token has expired");
    }

    if (newPassword.length < authMock.resetPassword.passwordMinLength) {
      throw new Error("Password is too short");
    }

    // Invalidate the token after successful password change.
    resetTokenExpiresAt = 0;
  },

  async verifyOtp(code) {
    if (isOtpVerified) {
      return false;
    }

    if (Date.now() > otpExpiresAt) {
      return false;
    }

    if (otpAttempts >= authMock.otp.maxAttempts) {
      return false;
    }

    if (code !== authMock.otp.code) {
      otpAttempts++;
      return false;
    }

    isOtpVerified = true;
    return true;
  },

  async resendOtp() {
    otpExpiresAt = Date.now() + authMock.otp.expiresIn * 1000;
    otpAttempts = 0;
    isOtpVerified = false;
  },

  async verifyTwoFactor(code) {
    return authMock.twoFactor.enabled && code === authMock.twoFactor.code;
  },
};
