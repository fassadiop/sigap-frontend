// src/services/referentiel.service.ts

import { api } from "./api";
import { TypeDocument } from "@/types/referentiel";

export interface ReferentielItem {
  id: number;
  code: string;
  libelle: string;
  actif: boolean;
}

export interface ReferentielListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: ReferentielItem[];
}

export const ReferentielService = {
  async getNationalites(): Promise<ReferentielItem[]> {
    const { data } =
      await api.get<ReferentielListResponse>(
        "/rh/referentiels/nationalites/"
      );

    return data.results;
  },

  async getStatutsAgents(): Promise<ReferentielItem[]> {
    const { data } =
      await api.get<ReferentielListResponse>(
        "/rh/referentiels/statuts-agents/"
      );

    return data.results;
  },

  async getPositionsAdministratives(): Promise<ReferentielItem[]> {
    const { data } =
      await api.get<ReferentielListResponse>(
        "/rh/referentiels/positions-administratives/"
      );

    return data.results;
  },

  async getEtatsCivils(): Promise<ReferentielItem[]> {
    const { data } =
      await api.get<ReferentielListResponse>(
        "/rh/referentiels/etats-civils/"
      );

    return data.results;
  },

  async getTypesDocuments(): Promise<TypeDocument[]> {
    const { data } = await api.get(
      "/rh/referentiels/types-documents/"
    );

    return data.results;
  },
};