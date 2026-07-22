import { z } from "zod";

export const FinInterimSchema = z.object({
  interim: z.number().int().positive(),

  date_fin: z.string().min(1),
});

export type FinInterimFormData = z.infer<typeof FinInterimSchema>;