import { z } from "zod";

export const InterimSchema = z.object({
  poste: z.number().int().positive(),
});

export type InterimFormData = z.infer<typeof InterimSchema>;