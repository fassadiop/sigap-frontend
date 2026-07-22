import { z } from "zod";

export const MutationSchema = z.object({
  structure: z.number().int().positive(),

  unite: z.number().int().positive(),

  poste: z.number().int().positive().optional(),
});

export type MutationFormData = z.infer<typeof MutationSchema>;