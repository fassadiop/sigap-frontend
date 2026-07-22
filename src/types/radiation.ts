import type { EvenementPayload } from "./evenement";

export interface RadiationData {
  motif: string;
  date_cessation_service: string;
  observations?: string;
}

export interface RadiationPayload extends EvenementPayload {
  radiation: RadiationData;
}