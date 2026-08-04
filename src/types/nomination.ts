import type { EvenementPayload } from "./evenement";

export interface NominationData {
  structure: number;
  unite: number;
  poste: number;
}

export interface NominationPayload extends EvenementPayload {
  nomination: NominationData;
}