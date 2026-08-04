import type { EvenementPayload } from "./evenement";

export interface ReclassementData {
  corps: number;
  grade: number;
  classe: number;
  echelon: number;
}

export interface ReclassementPayload extends EvenementPayload {
  reclassement: ReclassementData;
}