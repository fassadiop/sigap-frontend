import { z } from "zod";

export const RetraiteSchema = z.object({
  type_retraite: z.number().int().positive(),

  date_cessation_service: z.string().min(1),

  observations: z.string().optional(),
});

export type RetraiteFormData = z.infer<
  typeof RetraiteSchema
>;