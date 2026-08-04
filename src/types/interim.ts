import type { EvenementPayload } from "./evenement";

export interface InterimData {
  poste: number;
}

export interface InterimPayload extends EvenementPayload {
  interim: InterimData;
}


