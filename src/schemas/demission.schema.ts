import { z } from "zod";

export const DemissionSchema = z.object({
  motif: z.string().min(1),

  date_cessation_service: z.string().min(1),
});

export type DemissionFormData = z.infer<typeof DemissionSchema>;