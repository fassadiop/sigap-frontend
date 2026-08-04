import type { EvenementPayload } from "./evenement";

export interface AccidentTravailData {
  date_accident: string;
  lieu_accident: string;
  circonstances: string;
  consequences: string;
  observation?: string;
}

export interface AccidentTravailPayload
  extends EvenementPayload {
  accident_travail: AccidentTravailData;
}