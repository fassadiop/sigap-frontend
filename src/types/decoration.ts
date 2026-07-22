import type { EvenementPayload } from "./evenement";

export interface DecorationData {
  type_decoration: number;
  distinction: string;
  date_decoration: string;
  autorite_delivrance: string;
  observations?: string;
}

export interface DecorationPayload extends EvenementPayload {
  decoration: DecorationData;
}