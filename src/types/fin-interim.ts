import type { EvenementPayload } from "./evenement";

export interface FinInterimData {
  interim: number;
  date_fin: string;
}

export interface FinInterimPayload extends EvenementPayload {
  fin_interim: FinInterimData;
}