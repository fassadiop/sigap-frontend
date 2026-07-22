import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Structure,
  StructureCreate,
  StructureUpdate,
} from "@/types/referentiel";

class StructureService {
  private readonly endpoint = "/rh/organisation/structures/";

  async getStructures(params?: Record<string, unknown>) {
    const response = await api.get<PaginatedResponse<Structure>>(
      this.endpoint,
      {
        params,
      }
    );

    return response.data;
  }

  async getStructureById(id: number) {
    const response = await api.get<Structure>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: StructureCreate) {
    const response = await api.post<Structure>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: StructureUpdate
  ) {
    const response = await api.put<Structure>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<StructureUpdate>
  ) {
    const response = await api.patch<Structure>(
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

export default new StructureService();