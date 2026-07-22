import { z } from "zod";

export const AffectationSchema = z.object({
  structure: z.number().int().positive(),

  unite_organisationnelle: z.number().int().positive(),

  poste: z.number().int().positive().optional(),
});

export type AffectationFormData = z.infer<
  typeof AffectationSchema
>;