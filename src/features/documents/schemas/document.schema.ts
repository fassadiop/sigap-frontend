// src/features/documents/schemas/document.schema.ts

import { z } from "zod";

/* ==========================================================
 * Documents de l'agent
 * ========================================================== */

export const DocumentAgentSchema = z.object({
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

export type DocumentAgentFormValues =
  z.infer<typeof DocumentAgentSchema>;

/* ==========================================================
 * Documents administratifs
 * ========================================================== */

export const DocumentAdministratifSchema = z.object({
  evenement: z.number().min(1, {
    message: "L'événement est obligatoire.",
  }),

  type_document: z.number().min(1, {
    message: "Le type de document est obligatoire.",
  }),

  structure_emettrice: z.number().min(1, {
    message: "La structure émettrice est obligatoire.",
  }),

  numero_document: z.string().optional(),

  date_document: z.string().min(1, {
    message: "La date du document est obligatoire.",
  }),

  signataire: z.string().optional(),

  description: z.string().optional(),

  fichiers: z
  .array(
    z.instanceof(File)
  )
  .min(1, {
    message:
      "Veuillez sélectionner au moins un document.",
  }),
});

export type DocumentAdministratifFormValues =
  z.infer<typeof DocumentAdministratifSchema>;