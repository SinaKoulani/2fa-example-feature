import axios from "axios";
import type { AxiosInstance } from "axios";

export class HttpEngine {
  private static instance: HttpEngine | null = null;

  private readonly _http: AxiosInstance;

  private constructor() {
    this._http = axios.create({
      baseURL: import.meta.env.VITE_API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  public get http(): AxiosInstance {
    return this._http;
  }

  public static get http(): AxiosInstance {
    if (!HttpEngine.instance) {
      HttpEngine.instance = new HttpEngine();
    }

    return HttpEngine.instance.http;
  }
}
