import { z } from "zod";

export const DecorationSchema = z.object({
  type_decoration: z.number().int().positive(),

  distinction: z.string().min(1),

  date_decoration: z.string().min(1),

  autorite_delivrance: z.string().min(1),

  observations: z.string().optional(),
});

export type DecorationFormData = z.infer<
  typeof DecorationSchema
>;