import type { EvenementPayload } from "./evenement";

export interface CongeData {
  type_conge: number;
  date_cessation_service: string;
  date_reprise: string;
  decision_conge: number;
}

export interface CongePayload extends EvenementPayload {
  conge: CongeData;
}