import type { EvenementPayload } from "./evenement";

export interface CongeMaladieData {
  debut_conge: string;
  fin_conge: string;
  observation?: string;
}

export interface CongeMaladiePayload extends EvenementPayload {
  conge_maladie: CongeMaladieData;
}