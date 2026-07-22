import { z } from "zod";

export const ReintegrationSchema = z.object({
  evenement: z.number().int().positive(),

  date_reintegration: z.string().min(1),

  motif: z.string().optional(),
});

export type ReintegrationFormData = z.infer<
  typeof ReintegrationSchema
>;