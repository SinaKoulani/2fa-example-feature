import axios from "axios";
import type { AxiosError } from "axios";

interface ApiErrorResponse {
  message?: string | string[];
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly displayMessage: string;
  public readonly originalError: unknown;

  constructor(error: unknown) {
    const statusCode = axios.isAxiosError(error)
      ? (error.response?.status ?? 0)
      : 0;

    const displayMessage = ApiError.getMessage(error);

    super(displayMessage);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.displayMessage = displayMessage;
    this.originalError = error;
  }

  private static getMessage(error: unknown): string {
    if (!axios.isAxiosError(error)) {
      return error instanceof Error
        ? error.message
        : "An unexpected error occurred.";
    }

    const axiosError = error as AxiosError<ApiErrorResponse>;

    if (!axiosError.response) {
      return "Unable to connect to the server.";
    }

    const message = axiosError.response.data?.message;

    if (Array.isArray(message)) {
      return message.filter(Boolean).join(", ");
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    return "An unexpected API error occurred.";
  }

  public get redirectTo(): string | null {
    switch (this.statusCode) {
      case 401:
        return "/auth/login";

      default:
        return null;
    }
  }
}
