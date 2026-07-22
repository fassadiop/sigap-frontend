import { z } from "zod";

export const RecrutementSchema = z.object({
  corps: z.number().int().positive(),

  grade: z.number().int().positive(),

  classe: z.number().int().positive(),

  echelon: z.number().int().positive(),

  structure: z.number().int().positive(),

  unite_organisationnelle: z.number().int().positive(),

  poste: z.number().int().positive().optional(),

  type_recrutement: z.number().int().positive(),
});

export type RecrutementFormData = z.infer<
  typeof RecrutementSchema
>;