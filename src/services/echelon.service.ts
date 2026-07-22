import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Echelon,
  EchelonCreate,
  EchelonUpdate,
} from "@/types/referentiel";

class EchelonService {
  private readonly endpoint = "/rh/referentiels/echelons/";

  async getEchelons(params?: Record<string, unknown>) {
    const response = await api.get<PaginatedResponse<Echelon>>(
      this.endpoint,
      {
        params,
      }
    );

    return response.data;
  }

  async getEchelonById(id: number) {
    const response = await api.get<Echelon>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: EchelonCreate) {
    const response = await api.post<Echelon>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: EchelonUpdate
  ) {
    const response = await api.put<Echelon>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<EchelonUpdate>
  ) {
    const response = await api.patch<Echelon>(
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

export default new EchelonService();