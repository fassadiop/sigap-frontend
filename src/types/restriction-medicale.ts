import type { EvenementPayload } from "./evenement";

export interface RestrictionMedicaleData {
  date_effet: string;
  date_fin?: string;
  restriction: string;
  observation?: string;
}

export interface RestrictionMedicalePayload extends EvenementPayload {
  restriction_medicale: RestrictionMedicaleData;
}