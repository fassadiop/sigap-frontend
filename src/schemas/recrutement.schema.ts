import { z } from "zod";

export const RecrutementSchema = z.object({
  corps: z.number().int().positive(),

  grade: z.number().int().positive(),

  classe: z.number().int().positive(),

  echelon: z.number().int().positive(),

  structure: z.number().int().positive(),

  date_recrutement: z.string().min(1),
});

export type RecrutementFormData = z.infer<
  typeof RecrutementSchema
>;