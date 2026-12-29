import axios from "axios";
import type { AxiosInstance } from "axios";

/**
 * Provides the current access token from the host application.
 *
 * @returns The access token or null if no token is available.
 */
type AccessTokenProvider = () => string | null;

/**
 * Manages the application's shared Axios instance.
 *
 * Uses the Singleton pattern to ensure that all API requests
 * share the same HTTP client configuration.
 */
export class HttpEngine {
  private static instance: HttpEngine | null = null;

  private readonly _http: AxiosInstance;

  /**
   * Provides access to the access token without managing its storage.
   */
  private accessTokenProvider: AccessTokenProvider | null = null;

  /**
   * Creates and configures the Axios instance.
   *
   * Registers a request interceptor to attach the latest access token
   * to outgoing requests when available.
   *
   * @private
   */
  private constructor() {
    this._http = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this._http.interceptors.request.use((config) => {
      const token = this.accessTokenProvider?.();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        delete config.headers.Authorization;
      }

      return config;
    });
  }

  /**
   * Returns the configured Axios instance.
   *
   * @returns The shared Axios instance.
   */
  public get http(): AxiosInstance {
    return this._http;
  }

  /**
   * Registers or removes the access token provider.
   *
   * @param provider - Function that returns the current access token,
   * or null to remove the provider.
   */
  public setAccessTokenProvider(provider: AccessTokenProvider | null): void {
    this.accessTokenProvider = provider;
  }

  /**
   * Returns the Singleton HTTP instance.
   *
   * Creates the instance if it does not already exist.
   *
   * @returns The shared Axios instance.
   */
  public static get http(): AxiosInstance {
    if (!HttpEngine.instance) {
      HttpEngine.instance = new HttpEngine();
    }

    return HttpEngine.instance.http;
  }

  /**
   * Configures the access token provider for the shared HTTP client.
   *
   * @param provider - Function that supplies the current access token,
   * or null to remove the provider.
   */
  public static setAccessTokenProvider(
    provider: AccessTokenProvider | null,
  ): void {
    if (!HttpEngine.instance) {
      HttpEngine.instance = new HttpEngine();
    }

    HttpEngine.instance.setAccessTokenProvider(provider);
  }
}
