// src/services/corps.service.ts

import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Corps,
  CorpsCreate,
  CorpsUpdate,
} from "@/types/referentiel";

class CorpsService {
  private readonly endpoint = "/rh/referentiels/corps/";

  async getCorps(params?: Record<string, unknown>) {
    const response = await api.get<PaginatedResponse<Corps>>(
      this.endpoint,
      {
        params,
      }
    );

    return response.data;
  }

  async getCorpsById(id: number) {
    const response = await api.get<Corps>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: CorpsCreate) {
    const response = await api.post<Corps>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: CorpsUpdate
  ) {
    const response = await api.put<Corps>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<CorpsUpdate>
  ) {
    const response = await api.patch<Corps>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async delete(id: number) {
    await api.delete(`${this.endpoint}${id}/`);
  }
}

export default new CorpsService();