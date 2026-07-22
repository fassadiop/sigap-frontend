import { z } from "zod";

export const DecisionCongeSchema = z.object({
  type_conge: z.number().int().positive(),

  nombre_jours_accordes: z.number().int().positive(),
});

export type DecisionCongeFormData = z.infer<
  typeof DecisionCongeSchema
>;