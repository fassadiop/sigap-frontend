import { z } from "zod";

export const RepriseServiceSchema = z.object({
  date_reprise: z
    .string()
    .min(1, "La date de reprise est obligatoire"),

  observation: z.string().optional(),
});

export type RepriseServiceFormData =
  z.infer<typeof RepriseServiceSchema>;