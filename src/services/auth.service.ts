import { api } from "./api";
import type { AuthUser } from "@/store/auth.store";

export interface LoginPayload {
  username: string;
  password: string;
}

export const AuthService = {
  login(payload: LoginPayload) {
    return api.post("/auth/login/", payload);
  },

  refresh(refresh: string) {
    return api.post("/auth/token/refresh/", {
      refresh,
    });
  },

  me() {
    return api.get<AuthUser>("/auth/me/");
  },
};