import type { EvenementPayload } from "./evenement";

export interface TitularisationData {
  position_administrative: number;
  grade: number;
  classe: number;
  echelon: number;
}

export interface TitularisationPayload extends EvenementPayload {
  titularisation: TitularisationData;
}