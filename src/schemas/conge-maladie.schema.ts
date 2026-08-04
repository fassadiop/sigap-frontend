import { z } from "zod";

export const CongeMaladieSchema = z.object({
  debut_conge: z.string().min(1),

  fin_conge: z.string().min(1),

  observation: z.string().optional(),
});

export type CongeMaladieFormData = z.infer<
  typeof CongeMaladieSchema
>;