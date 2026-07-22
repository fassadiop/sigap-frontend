import { z } from "zod";

export const DisponibiliteSchema = z.object({
  date_debut: z.string().min(1),

  date_fin: z.string().min(1),

  motif: z.string().optional(),
});

export type DisponibiliteFormData = z.infer<
  typeof DisponibiliteSchema
>;