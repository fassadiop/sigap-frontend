import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Classe,
  ClasseCreate,
  ClasseUpdate,
} from "@/types/referentiel";

class ClasseService {
  private readonly endpoint = "/rh/referentiels/classes/";

  async getClasses(params?: Record<string, unknown>) {
    const response = await api.get<PaginatedResponse<Classe>>(
      this.endpoint,
      {
        params,
      }
    );

    return response.data;
  }

  async getClasseById(id: number) {
    const response = await api.get<Classe>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: ClasseCreate) {
    const response = await api.post<Classe>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: ClasseUpdate
  ) {
    const response = await api.put<Classe>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<ClasseUpdate>
  ) {
    const response = await api.patch<Classe>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async delete(id: number) {
    await api.delete(
      `${this.endpoint}${id}/`
    );
  }
}

export default new ClasseService();