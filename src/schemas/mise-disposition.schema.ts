import { z } from "zod";

export const MiseDispositionSchema = z.object({
  organisme_accueil: z.string().min(1),

  structure: z.string().min(1),

  date_fin_prevue: z.string().min(1),

  unite: z.string().optional(),

  date_debut: z.string().optional(),
});

export type MiseDispositionFormData = z.infer<
  typeof MiseDispositionSchema
>;