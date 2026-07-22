import type { EvenementPayload } from "@/types/evenement";

export interface RecrutementData {
  corps: number;
  grade: number;
  classe: number;
  echelon: number;
  structure: number;
  unite_organisationnelle: number;
  poste?: number;
  type_recrutement: number;
}

export interface RecrutementPayload extends EvenementPayload {
  recrutement: RecrutementData;
}