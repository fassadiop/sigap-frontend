import { z } from "zod";

export const InterimSchema = z.object({
  poste: z.number().int().positive(),

  date_debut: z.string().min(1),

  date_fin: z.string().min(1),
});

export type InterimFormData = z.infer<typeof InterimSchema>;