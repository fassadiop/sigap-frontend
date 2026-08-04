import type { EvenementPayload } from "./evenement";

export interface CongeMaterniteData {
  date_debut: string;
  date_fin: string;
  observation?: string;
}

export interface CongeMaternitePayload extends EvenementPayload {
  conge_maternite: CongeMaterniteData;
}