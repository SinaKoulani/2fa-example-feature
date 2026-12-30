import axios from "axios";

interface ApiErrorResponse {
  message?: string | string[];
}

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly originalError: unknown;

  constructor(error: unknown) {
    const statusCode = axios.isAxiosError(error)
      ? (error.response?.status ?? 0)
      : 0;

    const message = ApiError.getMessage(error);

    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.originalError = error;

    Object.setPrototypeOf(this, ApiError.prototype);
  }

  private static getMessage(error: unknown): string {
    if (!axios.isAxiosError<ApiErrorResponse>(error)) {
      return error instanceof Error
        ? error.message
        : "An unexpected error occurred.";
    }

    if (!error.response) {
      return "Unable to connect to the server.";
    }

    const message = error.response.data?.message;

    if (Array.isArray(message)) {
      return message.filter(Boolean).join(", ");
    }

    if (typeof message === "string" && message.trim()) {
      return message;
    }

    return "An unexpected API error occurred.";
  }

  public get displayMessage(): string {
    return this.message;
  }
}
