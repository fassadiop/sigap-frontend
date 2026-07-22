import { z } from "zod";

export const CongeSchema = z.object({
  type_conge: z.number().int().positive(),

  date_cessation_service: z.string().min(1),

  date_reprise: z.string().min(1),

  decision_conge: z.number().int().positive(),
});

export type CongeFormData = z.infer<
  typeof CongeSchema
>;