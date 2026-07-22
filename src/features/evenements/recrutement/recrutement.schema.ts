import { z } from "zod";

export const recrutementSchema = z.object({
  agent: z.number().min(1, "L'agent est obligatoire."),

  corps: z.number().min(1, "Le corps est obligatoire."),

  grade: z.number().min(1, "Le grade est obligatoire."),

  classe: z.number().min(1, "La classe est obligatoire."),

  echelon: z.number().min(1, "L'échelon est obligatoire."),

  structure: z.number().min(1, "La structure est obligatoire."),

  unite: z.number().nullable().optional(),

  poste: z.number().nullable().optional(),

  date_effet: z.string().min(1, "La date d'effet est obligatoire."),

  reference_acte: z.string().optional(),

  objet: z.string().min(1, "L'objet est obligatoire."),

  description: z.string().optional(),

  observation: z.string().optional(),
});

export type RecrutementFormData = z.infer<
  typeof recrutementSchema
>;