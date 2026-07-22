import { z } from "zod";

export const SanctionSchema = z.object({
  type_sanction: z.number().int().positive(),

  date_sanction: z.string().min(1),

  duree: z.number().int().positive().optional(),

  motif: z.string().min(1),

  observations: z.string().optional(),
});

export type SanctionFormData = z.infer<
  typeof SanctionSchema
>;