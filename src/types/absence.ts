import type { EvenementPayload } from "./evenement";

export interface AbsenceData {
  type_absence: number;
  date_debut: string;
  date_fin: string;
  nombre_jours: number;
  motif?: string;
  jours_deductibles: string;
}

export interface AbsencePayload extends EvenementPayload {
  absence: AbsenceData;
}