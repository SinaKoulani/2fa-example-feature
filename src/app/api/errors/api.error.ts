import axios from "axios";
import type { AxiosError } from "axios";

export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly displayMessage: string;
  public readonly originalError: unknown;

  constructor(error: unknown) {
    super("API request failed");

    this.name = "ApiError";
    this.originalError = error;

    if (axios.isAxiosError(error)) {
      this.statusCode = error.response?.status ?? 0;
      this.displayMessage = this.getMessage(error);
    } else {
      this.statusCode = 0;
      this.displayMessage =
        error instanceof Error
          ? error.message
          : "An unexpected error occurred.";
    }
  }

  private getMessage(error: AxiosError): string {
    if (!error.response) {
      return "Unable to connect to the server.";
    }

    switch (error.response.status) {
      case 400:
        return "Invalid request.";

      case 401:
        return "Authentication required.";

      case 403:
        return "You do not have permission to perform this action.";

      case 404:
        return "The requested resource was not found.";

      case 409:
        return "A conflict occurred.";

      case 422:
        return "The submitted data is invalid.";

      case 429:
        return "Too many requests. Please try again later.";

      default:
        if (error.response.status >= 500) {
          return "A server error occurred. Please try again later.";
        }

        return "An unexpected API error occurred.";
    }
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
