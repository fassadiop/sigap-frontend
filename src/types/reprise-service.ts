import type { EvenementPayload } from "./evenement";

export interface RepriseServiceData {
  date_reprise: string;
  observation?: string;
}

export interface RepriseServicePayload
  extends EvenementPayload {
  reprise_service: RepriseServiceData;
}