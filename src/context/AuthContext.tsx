"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/context/AuthContext.tsx

Description :
    Contexte d'authentification.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import {
    createContext,
} from "react";

import type {
    CurrentUser,
} from "@/types/auth";

export interface AuthContextType {

    /**
     * Utilisateur connecté.
     */
    user: CurrentUser | null;

    /**
     * Chargement du contexte.
     */
    loading: boolean;

    /**
     * Recharge l'utilisateur connecté.
     */
    refreshUser: () => Promise<void>;

    /**
     * Déconnecte l'utilisateur.
     */
    logout: () => Promise<void>;

    /**
     * Vérifie une permission.
     */
    hasPermission: (
        permission: string,
    ) => boolean;

    /**
     * Vérifie un groupe.
     */
    hasGroup: (
        groupe: string,
    ) => boolean;

}

export const AuthContext =
    createContext<AuthContextType | null>(
        null,
    );