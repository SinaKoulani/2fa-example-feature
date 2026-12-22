import { authMock } from "./auth.mock";

import type { AuthProvider } from "../services/auth/auth.provider";

// OTP state
let otpExpiresAt = Date.now() + authMock.otp.expiresIn * 1000;
let otpAttempts = 0;
let isOtpVerified = false;

export const mockAuthProvider: AuthProvider = {
  async requestPasswordReset(email) {
    return email === authMock.resetPassword.email
      ? undefined
      : Promise.reject(new Error("Email not found"));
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
