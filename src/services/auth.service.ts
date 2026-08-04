/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/services/auth.service.ts

Description :
    Service d'authentification.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { api } from "./api";

import type {
    CurrentUser,
    LoginRequest,
    LoginResponse,
} from "@/types/auth";

export const AuthService = {

    login(
        payload: LoginRequest,
    ) {
        return api.post<LoginResponse>(
            "/auth/login/",
            payload,
        );
    },

    refresh(
        refresh: string,
    ) {
        return api.post<LoginResponse>(
            "/auth/token/refresh/",
            {
                refresh,
            },
        );
    },

    logout(
        refresh: string,
    ) {
        return api.post(
            "/auth/logout/",
            {
                refresh,
            },
        );
    },

    me() {
        return api.get<CurrentUser>(
            "/auth/me/",
        );
    },

};