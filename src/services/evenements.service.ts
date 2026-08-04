import { api } from "./api";

export interface EvenementRecherche {
  id: number;

  date_effet: string;

  reference_acte?: string;

  objet?: string;

  agent: {
    id: number;
    matricule: string;
    nom: string;
    prenom: string;
  };

  type_evenement: {
    id: number;
    code: string;
    libelle: string;
  };
}

export class EvenementService {
  async create(data: unknown) {
    const response = await api.post(
      "/rh/carriere/evenements/",
      data
    );

    return response.data;
  }

  async search(
    query: string
  ): Promise<EvenementRecherche[]> {

    const response = await api.get(
      "/rh/carriere/evenements/",
      {
        params: {
          search: query,
          page_size: 10,
        },
      }
    );

    return response.data.results;
  }
}

export default new EvenementService();