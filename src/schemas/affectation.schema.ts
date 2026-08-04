import { z } from "zod";

/**
 * Schéma de l'affectation.
 *
 * Règles métier :
 * - Structure : obligatoire.
 * - Unité : facultative.
 * - Poste : facultatif.
 */
export const AffectationSchema = z.object({
  structure: z
    .number()
    .int()
    .positive({
      message: "La structure est obligatoire.",
    }),

  unite: z
    .number()
    .int()
    .positive()
    .optional(),

  poste: z
    .number()
    .int()
    .positive()
    .optional(),
});

export type AffectationFormData = z.infer<
  typeof AffectationSchema
>;