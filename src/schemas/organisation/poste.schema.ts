import { z } from "zod";

export const PosteSchema = z.object({
  structure: z
    .number()
    .positive("La structure est obligatoire."),

  unite: z
    .number()
    .positive()
    .nullable()
    .optional(),

  code: z
    .string()
    .trim()
    .min(1, "Le code est obligatoire.")
    .max(30, "Le code ne peut pas dépasser 30 caractères."),

  libelle: z
    .string()
    .trim()
    .min(1, "Le libellé est obligatoire.")
    .max(255, "Le libellé ne peut pas dépasser 255 caractères."),

  description: z
    .string()
    .trim()
    .optional(),

  hierarchie_minimale: z
    .number()
    .positive()
    .nullable()
    .optional(),

  est_responsable: z
    .boolean()
    .optional(),

  est_budgetise: z
    .boolean()
    .optional(),

  actif: z
    .boolean()
    .optional(),
});

export type PosteFormData = z.infer<
  typeof PosteSchema
>;