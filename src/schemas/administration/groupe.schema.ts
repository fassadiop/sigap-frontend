/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/schemas/administration/groupe.schema.ts

Description :
    Schéma Zod des groupes.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { z } from "zod";

export const GroupeSchema = z.object({

    name: z
        .string()
        .trim()
        .min(
            1,
            "Le nom du groupe est obligatoire.",
        )
        .max(
            150,
            "Le nom du groupe est trop long.",
        ),

    permissions: z
        .array(
            z.number(),
        )
        .min(
            1,
            "Veuillez sélectionner au moins une permission.",
        ),

});

export type GroupeFormData =
    z.infer<
        typeof GroupeSchema
    >;