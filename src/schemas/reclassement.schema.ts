import { z } from "zod";

export const ReclassementSchema = z.object({
  corps: z.number().int().positive(),

  grade: z.number().int().positive(),

  classe: z.number().int().positive(),

  echelon: z.number().int().positive(),

  motif: z.string().optional(),
});

export type ReclassementFormData = z.infer<typeof ReclassementSchema>;