/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/types/administration/permission.ts

Description :
    Types TypeScript des permissions.

Auteur : SGCP
Version : 1.0
==========================================================
*/

export interface Permission {

    id: number;

    name: string;

    codename: string;

    application: string;

    modele: string;

    action: string;

}