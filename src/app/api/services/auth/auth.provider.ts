export interface AuthProvider {
  requestPasswordReset(email: string): Promise<void>;

  changePassword(token: string, newPassword: string): Promise<void>;

  verifyOtp(code: string): Promise<boolean>;

  resendOtp(): Promise<void>;

  verifyTwoFactor(code: string): Promise<boolean>;
}
