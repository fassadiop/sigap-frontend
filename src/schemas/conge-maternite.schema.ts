import { z } from "zod";

export const CongeMaterniteSchema = z.object({
  date_debut: z.string().min(1),

  date_fin: z.string().min(1),

  observation: z.string().optional(),
});

export type CongeMaterniteFormData = z.infer<
  typeof CongeMaterniteSchema
>;