import { z } from "zod";

export const AccidentTravailSchema = z.object({
  date_accident: z
    .string()
    .min(1, "La date de l'accident est obligatoire"),

  lieu_accident: z
    .string()
    .min(1, "Le lieu est obligatoire"),

  circonstances: z
    .string()
    .min(1, "Les circonstances sont obligatoires"),

  consequences: z
    .string()
    .min(1, "Les conséquences sont obligatoires"),

  observation: z.string().optional(),
});

export type AccidentTravailFormData =
  z.infer<typeof AccidentTravailSchema>;