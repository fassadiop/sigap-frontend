import type { EvenementPayload } from "./evenement";

export interface ReclassementData {
  corps: number;
  grade: number;
  classe: number;
  echelon: number;
  motif?: string;
}

export interface ReclassementPayload extends EvenementPayload {
  reclassement: ReclassementData;
}