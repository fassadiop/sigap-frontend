import type { EvenementPayload } from "./evenement";

export interface DisponibiliteData {
  date_debut: number;
  date_fin: string;
  motif?: string;
}

export interface DisponibilitePayload extends EvenementPayload {
  disponibilite: DisponibiliteData;
}