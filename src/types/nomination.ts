import type { EvenementPayload } from "./evenement";

export interface NominationData {
  structure: number;
  unite_organisationnelle: number;
  poste: number;
}

export interface NominationPayload extends EvenementPayload {
  nomination: NominationData;
}