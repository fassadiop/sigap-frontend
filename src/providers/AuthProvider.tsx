"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { ROUTES } from "@/config/routes";

interface AuthProviderProps {
  children: React.ReactNode;
}

export default function AuthProvider({
  children,
}: AuthProviderProps) {
  const router = useRouter();

  const setUser = useAuthStore(
    (state) => state.setUser
  );

  const logout = useAuthStore(
    (state) => state.logout
  );

  const [isInitializing, setIsInitializing] =
    useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const accessToken =
        localStorage.getItem("access_token");

      if (!accessToken) {
        logout();
        router.replace(ROUTES.LOGIN);
        setIsInitializing(false);
        return;
      }

      try {
        const response =
          await AuthService.me();

        setUser(response.data);
      } catch {
        logout();
        router.replace(ROUTES.LOGIN);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();
  }, [logout, router, setUser]);

  if (isInitializing) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">
          Chargement...
        </p>
      </div>
    );
  }

  return children;
}