import otpData from "./otp.json";
import resetPasswordData from "./reset-password.json";
import twoFactorData from "./two-factor.json";

import type {
  OtpMock,
  ResetPasswordMock,
  TwoFactorMock,
} from "../services/auth/auth.types.ts";

export const authMock = {
  otp: otpData as OtpMock,
  resetPassword: resetPasswordData as ResetPasswordMock,
  twoFactor: twoFactorData as TwoFactorMock,
};
