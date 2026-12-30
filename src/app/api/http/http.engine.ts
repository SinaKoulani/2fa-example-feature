import axios from "axios";
import type { AxiosInstance } from "axios";

type AccessTokenProvider = () => string | null;

export class HttpEngine {
  private _http: AxiosInstance;

  private accessTokenProvider: AccessTokenProvider | null = null;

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

  public get http(): AxiosInstance {
    return this._http;
  }

  public setAccessTokenProvider(provider: AccessTokenProvider | null): void {
    this.accessTokenProvider = provider;
  }

  private static _instance: HttpEngine | null = null;

  public static getInstance(): HttpEngine {
    if (!HttpEngine._instance) {
      HttpEngine._instance = new HttpEngine();
    }

    return HttpEngine._instance;
  }

  public static get http(): AxiosInstance {
    return HttpEngine.getInstance().http;
  }

  public static setAccessTokenProvider(
    provider: AccessTokenProvider | null,
  ): void {
    HttpEngine.getInstance().setAccessTokenProvider(provider);
  }
}
