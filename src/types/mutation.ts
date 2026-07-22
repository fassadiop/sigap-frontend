import type { EvenementPayload } from "./evenement";

export interface MutationData {
  structure: number;
  unite: number;
  poste?: number;
}

export interface MutationPayload extends EvenementPayload {
  mutation: MutationData;
}