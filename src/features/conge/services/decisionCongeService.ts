import { api } from "../../../services/api";

export interface DecisionConge {
  id: number;
  evenement: {
    id: number;
    reference_acte: string;
    objet: string;
    date_effet: string;
    agent: {
      id: number;
      matricule: string;
      nom: string;
      prenom: string;
    };
    statut: {
      id: number;
      code: string;
      libelle: string;
    };
  };
  type_conge: {
    id: number;
    code: string;
    libelle: string;
  };
  nombre_jours_accordes: number;
}

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

class DecisionCongeService {
  async list(
    params?: Record<string, unknown>,
  ): Promise<DecisionConge[]> {

    const { data } =
      await api.get<
        PaginatedResponse<DecisionConge>
      >(
        "/rh/conges/decisions/",
        {
          params,
        },
      );

    return data.results;

  }
}

export const decisionCongeService = new DecisionCongeService();