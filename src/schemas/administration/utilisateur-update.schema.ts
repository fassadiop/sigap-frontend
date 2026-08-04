/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/schemas/administration/utilisateur-update.schema.ts

Description :
    Schéma Zod de modification
    d'un utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { z } from "zod";

export const UtilisateurUpdateSchema = z.object({

    email: z
        .string()
        .email(
            "Adresse e-mail invalide.",
        )
        .optional()
        .or(z.literal("")),

    is_active: z.boolean(),

    groupes: z
        .array(
            z.number(),
        )
        .min(
            1,
            "Veuillez sélectionner au moins un groupe.",
        ),

});

export type UtilisateurUpdateFormData =
    z.infer<
        typeof UtilisateurUpdateSchema
    >;