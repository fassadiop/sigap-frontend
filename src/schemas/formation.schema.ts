import { z } from "zod";

export const FormationSchema = z.object({
  type_formation: z.number().int().positive(),

  intitule: z.string().min(1),

  organisme: z.string().min(1),

  date_fin_prevue: z.string().min(1),

  observations: z.string().optional(),
});

export type FormationFormData = z.infer<typeof FormationSchema>;