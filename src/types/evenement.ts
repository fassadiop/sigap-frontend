// src/types/evenement.ts

export interface EvenementFormData {
  // ==================================================================
  // Informations générales
  // ==================================================================

  agent: number;
  type_evenement: number;
  statut: number;
  position_administrative: number;
  date_effet: string;

  // ==================================================================
  // Acte administratif
  // ==================================================================

  type_document?: number;
  reference_acte?: string;
  date_acte?: string;
  autorite_signataire?: string;
  objet?: string;
  description?: string;
  observation?: string;

  // ==================================================================
  // Informations spécifiques
  // ==================================================================

  [key: string]: unknown;
}

// Alias conservé pour les appels API existants
export type EvenementPayload = EvenementFormData;