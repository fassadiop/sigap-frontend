/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/types/administration/groupe.ts

Description :
    Types TypeScript des groupes
    d'administration.

Auteur : SGCP
Version : 1.0
==========================================================
*/

export interface PermissionSimple {
    id: number;
    name: string;
    codename: string;
}

export interface Groupe {
    id: number;
    name: string;
    nombre_utilisateurs: number;
}

export interface GroupeDetail {
    id: number;
    name: string;
    nombre_utilisateurs: number;
    permissions: PermissionSimple[];
}

export interface GroupeCreate {
    name: string;
    permissions: number[];
}

export interface GroupeUpdate {
    name: string;
    permissions: number[];
}