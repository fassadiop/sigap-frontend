import { api } from "./api";

export interface TypeEvenement {
  id: number;
  code: string;
  libelle: string;
}

class TypeEvenementService {
  async list(): Promise<TypeEvenement[]> {
    const response = await api.get(
      "/rh/referentiels/types-evenements/"
    );

    return response.data.results ?? response.data;
  }
}

export default new TypeEvenementService();