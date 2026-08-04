/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/store/auth.store.ts

Description :
    Store global d'authentification.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { create } from "zustand";

import type {
  CurrentUser,
} from "@/types/auth";

interface AuthState {

  accessToken: string | null;

  refreshToken: string | null;

  user: CurrentUser | null;

  isAuthenticated: boolean;

  /**
   * Connexion.
   */
  login: (
    access: string,
    refresh: string,
  ) => void;

  /**
   * Définit l'utilisateur connecté.
   */
  setUser: (
    user: CurrentUser,
  ) => void;

  /**
   * Déconnexion.
   */
  logout: () => void;

  /**
   * Vérifie si l'utilisateur possède
   * une permission.
   */
  hasPermission: (
    permission: string,
  ) => boolean;

  /**
   * Vérifie si l'utilisateur appartient
   * à un groupe.
   */
  hasGroup: (
    groupe: string,
  ) => boolean;

  /**
   * Vérifie si l'utilisateur est
   * Super Administrateur.
   */
  isSuperUser: () => boolean;

}

export const useAuthStore =
  create<AuthState>(
    (set, get) => ({

      accessToken: null,

      refreshToken: null,

      user: null,

      isAuthenticated: false,

      login: (
        access,
        refresh,
      ) => {

        localStorage.setItem(
          "access_token",
          access,
        );

        localStorage.setItem(
          "refresh_token",
          refresh,
        );

        set({

          accessToken: access,

          refreshToken: refresh,

          isAuthenticated: true,

        });

      },

      setUser: (
        user,
      ) => {

        set({

          user,

          isAuthenticated: true,

        });

      },

      logout: () => {

        localStorage.removeItem(
          "access_token",
        );

        localStorage.removeItem(
          "refresh_token",
        );

        set({

          accessToken: null,

          refreshToken: null,

          user: null,

          isAuthenticated: false,

        });

      },

      hasPermission: (
        permission,
      ) => {

        const user =
          get().user;

        if (!user) {

          return false;

        }

        if (user.is_superuser) {

          return true;

        }

        return user.permissions.includes(
          permission,
        );

      },

      hasGroup: (
        groupe,
      ) => {

        const user =
          get().user;

        if (!user) {

          return false;

        }

        return user.groupes.includes(
          groupe,
        );

      },

      isSuperUser: () => {

        return (
          get().user?.is_superuser ??
          false
        );

      },

    }),
  );