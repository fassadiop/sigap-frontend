import { z } from "zod";

export const NominationSchema = z.object({
  structure: z.number().int().positive(),

  unite_organisationnelle: z.number().int().positive(),

  poste: z.number().int().positive(),
});

export type NominationFormData = z.infer<typeof NominationSchema>;