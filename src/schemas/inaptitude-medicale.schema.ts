// src/schemas/inaptitude-medicale.schema.ts

import { z } from "zod";

export const InaptitudeMedicaleSchema = z.object({
  type_inaptitude: z.number().int().positive(),

  date_effet: z.string().min(1),

  date_fin: z.string().optional(),

  observation: z.string().optional(),
});

export type InaptitudeMedicaleFormData =
  z.infer<typeof InaptitudeMedicaleSchema>;