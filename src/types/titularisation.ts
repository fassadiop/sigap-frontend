import type { EvenementPayload } from "./evenement";

export interface TitularisationData {
  corps: number;
  grade: number;
  classe: number;
  echelon: number;
}

export interface TitularisationPayload extends EvenementPayload {
  titularisation: TitularisationData;
}