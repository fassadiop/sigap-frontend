import { z } from "zod";

export const RadiationSchema = z.object({
  motif: z.string().min(1),

  date_cessation_service: z.string().min(1),

  observations: z.string().optional(),
});

export type RadiationFormData = z.infer<typeof RadiationSchema>;