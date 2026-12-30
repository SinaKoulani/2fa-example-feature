import type { AxiosRequestConfig } from "axios";

import { ApiError } from "../errors/api.error";
import { HttpEngine } from "./http.engine";

type Output<T> = { isOK: true; data: T } | { isOK: false; error: ApiError };

export async function httpRequest<T>(
  requestConfig: AxiosRequestConfig,
): Promise<Output<T>> {
  try {
    const response = await HttpEngine.http.request<T>(requestConfig);

    return {
      isOK: true,
      data: response.data,
    };
  } catch (error: unknown) {
    return {
      isOK: false,
      error: new ApiError(error),
    };
  }
}
