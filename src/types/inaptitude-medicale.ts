// src/types/inaptitude-medicale.ts

import type { EvenementPayload } from "./evenement";

export interface InaptitudeMedicaleData {
  type_inaptitude: number;
  date_effet: string;
  date_fin?: string;
  observation?: string;
}

export interface InaptitudeMedicalePayload
  extends EvenementPayload {
  inaptitude_medicale: InaptitudeMedicaleData;
}