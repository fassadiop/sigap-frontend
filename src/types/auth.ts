/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/types/auth.ts

Description :
    Types liés à l'authentification
    et à l'utilisateur connecté.

Auteur : SGCP
Version : 1.0
==========================================================
*/

export interface CurrentUser {

    id: number;

    username: string;

    first_name: string;

    last_name: string;

    email: string;

    is_staff: boolean;

    is_superuser: boolean;

    groupes: string[];

    permissions: string[];

}

export interface LoginResponse {

    access: string;

    refresh: string;

}

export interface LoginRequest {

    username: string;

    password: string;

}