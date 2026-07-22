import { z } from "zod";

export const DetachementSchema = z.object({
  organisme_accueil: z.string().min(1),

  structure: z.string().min(1),

  date_fin: z.string().min(1),

  unite: z.string().optional(),

  date_debut: z.string().optional(),
});

export type DetachementFormData = z.infer<typeof DetachementSchema>;