import { z } from "zod";

export const agentSchema = z.object({
  matricule: z.string().optional(),

  numero_solde: z.string().optional(),

  nom: z
    .string()
    .min(1, "Le nom est obligatoire."),

  prenom: z
    .string()
    .min(1, "Le prénom est obligatoire."),

  sexe: z
    .number()
    .min(1, "Le sexe est obligatoire."),

  date_naissance: z
    .string()
    .min(1, "La date de naissance est obligatoire."),

  lieu_naissance: z
    .string()
    .min(1, "Le lieu de naissance est obligatoire."),

  nationalite: z
    .number()
    .min(1, "La nationalité est obligatoire."),

  statut: z
    .number()
    .min(1, "Le statut est obligatoire."),

  telephone: z.string().optional(),

  email: z
    .string()
    .email("Adresse e-mail invalide.")
    .or(z.literal(""))
    .optional(),

  adresse: z.string().optional(),

  etat_civil: z
    .number()
    .min(1, "L'état civil est obligatoire."),

  date_recrutement: z
    .string()
    .min(1, "La date de recrutement est obligatoire."),

  nom_jeune_fille: z.string().optional(),

  photo: z
    .instanceof(File)
    .optional()
    .or(z.null()),
});

export type AgentFormValues =
  z.infer<typeof agentSchema>;