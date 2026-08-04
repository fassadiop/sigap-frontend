import { z } from "zod";

export const UniteSchema = z.object({
  structure: z
    .number()
    .positive("La structure est obligatoire."),

  parent: z
    .number()
    .positive()
    .nullable()
    .optional(),

  type_unite: z
    .number()
    .positive("Le type d'unité est obligatoire."),

  code: z
    .string()
    .trim()
    .min(1, "Le code est obligatoire.")
    .max(30, "Le code ne peut pas dépasser 30 caractères."),

  sigle: z
    .string()
    .trim()
    .max(50, "Le sigle ne peut pas dépasser 50 caractères.")
    .optional(),

  nom: z
    .string()
    .trim()
    .min(1, "Le nom est obligatoire.")
    .max(255, "Le nom ne peut pas dépasser 255 caractères."),

  ordre: z
    .number()
    .int("L'ordre doit être un entier.")
    .min(0, "L'ordre doit être positif."),

  responsable: z
    .number()
    .positive()
    .nullable()
    .optional(),

  actif: z
    .boolean()
    .optional(),
});

export type UniteFormData = z.infer<
  typeof UniteSchema
>;