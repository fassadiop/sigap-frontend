import { z } from "zod";

export const TitularisationSchema = z.object({
  corps: z.number().int().positive(),

  grade: z.number().int().positive(),

  classe: z.number().int().positive(),

  echelon: z.number().int().positive(),
});

export type TitularisationFormData = z.infer<
  typeof TitularisationSchema
>;