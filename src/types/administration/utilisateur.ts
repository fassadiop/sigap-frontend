/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/types/administration/utilisateur.ts

Description :
    Types TypeScript des utilisateurs SGCP.

Auteur : SGCP
Version : 1.0
==========================================================
*/
export interface GroupeSimple {
    id: number;
    name: string;
}

export interface ProfilAdministration {
    id: number;
    user: string;
    structure_racine: number | null;
    actif: boolean;
    created_at: string;
    updated_at: string;
}

export interface Utilisateur {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    is_active: boolean;
    is_superuser: boolean;
    groupes: GroupeSimple[];
    profil_administration: ProfilAdministration | null;
    last_login: string | null;
    date_joined: string;
}

export interface UtilisateurCreate {
    agent: number;
    groupes: number[];
}

export interface UtilisateurUpdate {
    email?: string;
    is_active?: boolean;
    groupes?: number[];
}

export interface UtilisateurResponse extends Utilisateur {
    password?: string;
}