import { z } from "zod";

export const MissionSchema = z.object({
  destination: z.string().min(1),

  objet_mission: z.string().min(1),

  date_depart: z.string().min(1),

  date_retour: z.string().min(1),

  moyen_transport: z.string().optional(),

  observations: z.string().optional(),
});

export type MissionFormData = z.infer<typeof MissionSchema>;