import { z } from "zod";

export const AbsenceSchema = z.object({
  type_absence: z.number().int().positive(),

  date_debut: z.string().min(1),

  date_fin: z.string().min(1),

  nombre_jours: z.number().int().positive(),

  motif: z.string().optional(),

  jours_deductibles: z.number().int().min(0),
});

export type AbsenceFormData = z.infer<
  typeof AbsenceSchema
>;