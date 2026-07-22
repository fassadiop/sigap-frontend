import type { EvenementPayload } from "./evenement";

export interface RetraiteData {
  type_retraite: number;
  date_cessation_service: string;
  observations?: string;
}

export interface RetraitePayload extends EvenementPayload {
  retraite: RetraiteData;
}