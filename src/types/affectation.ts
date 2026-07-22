import type { EvenementPayload } from "./evenement";

export interface AffectationData {
  structure: number;
  unite_organisationnelle: number;
  poste?: number;
}

export interface AffectationPayload extends EvenementPayload {
  affectation: AffectationData;
}