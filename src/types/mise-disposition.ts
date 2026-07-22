import type { EvenementPayload } from "./evenement";

export interface MiseDispositionData {
  organisme_accueil: string;
  structure: string;
  date_fin_prevue: string;
  unite?: string;
  date_debut?: string;
}

export interface MiseDispositionPayload extends EvenementPayload {
  mise_disposition: MiseDispositionData;
}