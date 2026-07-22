import type { EvenementPayload } from "./evenement";

export interface SanctionData {
  type_sanction: number;
  date_sanction: string;
  duree?: number;
  motif: string;
  observations?: string;
}

export interface SanctionPayload extends EvenementPayload {
  sanction: SanctionData;
}