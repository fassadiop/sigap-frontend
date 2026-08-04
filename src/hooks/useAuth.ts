// src/hooks/useAuth.ts

import { useAuthStore } from "@/store/auth.store";

export function useAuth() {
  return useAuthStore();
}