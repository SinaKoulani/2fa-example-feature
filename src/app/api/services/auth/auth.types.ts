export type OtpMock = {
  code: string;
  expiresIn: number;
  maxAttempts: number;
  verified: boolean;
};

export type ResetPasswordMock = {
  email: string;
  token: string;
  expiresIn: number;
  passwordMinLength: number;
};

export type TwoFactorMock = {
  enabled: boolean;
  code: string;
  expiresIn: number;
  backupCodes: string[];
};
