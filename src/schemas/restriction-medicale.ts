import { z } from "zod";

export const RestrictionMedicaleSchema = z.object({
  date_effet: z.string().min(1, "La date d'effet est obligatoire"),

  date_fin: z.string().optional(),

  restriction: z
    .string()
    .min(1, "La restriction médicale est obligatoire"),

  observation: z.string().optional(),
});

export type RestrictionMedicaleFormData =
  z.infer<typeof RestrictionMedicaleSchema>;