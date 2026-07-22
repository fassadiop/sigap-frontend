// src/features/evenements/schema/evenement.schema.ts

import { z } from "zod";

export const evenementSchema = z.object({
  date_effet: z
    .string()
    .min(1, "La date d'effet est obligatoire"),

  date_fin: z
    .string()
    .nullable()
    .optional(),

  reference_acte: z
    .string()
    .optional(),

  objet: z
    .string()
    .min(1, "L'objet est obligatoire"),

  description: z
    .string()
    .optional(),

  observation: z
    .string()
    .optional(),

  actif: z
    .boolean()
    .default(true),
});

export type EvenementFormInput = z.input<typeof evenementSchema>;

export type EvenementFormData = z.output<typeof evenementSchema>;