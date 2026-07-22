import type { EvenementPayload } from "./evenement";

export interface ReintegrationData {
  evenement: number;
  date_reintegration: string;
  motif?: string;
}

export interface ReintegrationPayload extends EvenementPayload {
  reintegration: ReintegrationData;
}