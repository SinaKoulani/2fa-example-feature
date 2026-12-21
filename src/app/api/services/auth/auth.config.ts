import { AuthService } from "./auth.service";
import { mockAuthProvider } from "../../mock/auth.mock-provider";

export const authService = new AuthService(mockAuthProvider);
