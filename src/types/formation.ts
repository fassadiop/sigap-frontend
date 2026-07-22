import type { EvenementPayload } from "./evenement";

export interface FormationData {
  type_formation: number;
  intitule: string;
  organisme: string;
  date_fin_prevue: string;
  observations?: string;
}

export interface FormationPayload extends EvenementPayload {
  formation: FormationData;
}