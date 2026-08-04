import { z } from "zod";

export const StructureSchema = z.object({
  type_structure: z
  .number()
  .positive("Le type de structure est obligatoire."),

  parent: z
    .number()
    .positive()
    .nullable()
    .optional(),

  code: z
    .string()
    .trim()
    .min(1, "Le code est obligatoire.")
    .max(30, "Le code ne peut pas dépasser 30 caractères."),

  nom: z
    .string()
    .trim()
    .min(1, "Le nom est obligatoire.")
    .max(255, "Le nom ne peut pas dépasser 255 caractères."),

  sigle: z
    .string()
    .trim()
    .min(1, "Le sigle est obligatoire.")
    .max(50, "Le sigle ne peut pas dépasser 50 caractères."),

  telephone: z
    .string()
    .trim()
    .max(30, "Le téléphone ne peut pas dépasser 30 caractères.")
    .optional(),

  email: z
    .string()
    .email("Adresse e-mail invalide.")
    .or(z.literal(""))
    .optional(),

  adresse: z
    .string()
    .optional(),

  site_web: z
    .string()
    .url("URL invalide.")
    .or(z.literal(""))
    .optional(),

  date_creation: z
    .string()
    .nullable()
    .optional(),

  actif: z
    .boolean()
    .optional(),
});

export type StructureFormData = z.infer<
  typeof StructureSchema
>;