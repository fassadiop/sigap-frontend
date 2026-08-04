import type { EvenementPayload } from "./evenement";

/**
 * Données spécifiques à une affectation.
 *
 * Règles métier :
 * - Structure : obligatoire.
 * - Unité : facultative.
 * - Poste : facultatif.
 */
export interface AffectationData {
  structure: number;
  unite?: number;
  poste?: number;
}

export interface AffectationPayload extends EvenementPayload {
  affectation: AffectationData;
}