import type { EvenementPayload } from "./evenement";

export interface InterimData {
  poste: number;
  date_debut: string;
  date_fin: string;
}

export interface InterimPayload extends EvenementPayload {
  interim: InterimData;
}


