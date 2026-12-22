import type { AuthProvider } from "./auth.provider";

export class AuthService {
  private readonly provider: AuthProvider;

  constructor(provider: AuthProvider) {
    this.provider = provider;
  }

  verifyOtp(code: string): Promise<boolean> {
    return this.provider.verifyOtp(code);
  }

  resendOtp(): Promise<void> {
    return this.provider.resendOtp();
  }

  verifyTwoFactor(code: string): Promise<boolean> {
    return this.provider.verifyTwoFactor(code);
  }

  requestPasswordReset(email: string): Promise<void> {
    return this.provider.requestPasswordReset(email);
  }

  changePassword(token: string, newPassword: string): Promise<void> {
    return this.provider.changePassword(token, newPassword);
  }
}
