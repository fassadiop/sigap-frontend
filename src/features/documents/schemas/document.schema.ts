import { z } from "zod";

export const documentSchema = z.object({
  type_document: z.number().min(1, {
    message: "Le type de document est obligatoire.",
  }),

  numero_document: z.string().optional(),

  date_document: z.string().optional(),

  date_expiration: z.string().optional(),

  description: z.string().optional(),

  fichier: z.instanceof(File, {
    message: "Veuillez sélectionner un fichier.",
  }),
});

export type DocumentFormValues = z.infer<typeof documentSchema>;