import type { EvenementPayload } from "./evenement";

export interface DemissionData {
  motif: string;
  date_cessation_service: string;
}

export interface DemissionPayload extends EvenementPayload {
  demission: DemissionData;
}