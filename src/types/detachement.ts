import type { EvenementPayload } from "./evenement";

export interface DetachementData {
  organisme_accueil: string;
  structure: string;
  date_fin: string;
  unite?: string;
  date_debut?: string;
}

export interface DetachementPayload extends EvenementPayload {
  detachement: DetachementData;
}