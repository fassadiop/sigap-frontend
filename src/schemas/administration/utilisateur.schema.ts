/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/schemas/administration/utilisateur.schema.ts

Description :
    Schéma Zod de création et de modification
    d'un utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { z } from "zod";


export const UtilisateurSchema = z.object({

    agent: z
        .number()
        .gt(
            0,
            "Veuillez sélectionner un agent.",
        ),

    groupes: z
        .array(
            z.number(),
        )
        .min(
            1,
            "Veuillez sélectionner au moins un groupe.",
        ),

});


export type UtilisateurFormData =
    z.infer<
        typeof UtilisateurSchema
    >;