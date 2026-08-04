import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";

import type {
  Hierarchie,
  HierarchieCreate,
  HierarchieUpdate,
} from "@/types/referentiel";

class HierarchieService {
  private readonly endpoint =
    "/rh/referentiels/hierarchies/";

  async getHierarchies(
    params?: Record<string, unknown>
  ) {
    const response = await api.get<
      PaginatedResponse<Hierarchie>
    >(this.endpoint, {
      params,
    });

    return response.data;
  }

  async getHierarchieById(id: number) {
    const response =
      await api.get<Hierarchie>(
        `${this.endpoint}${id}/`
      );

    return response.data;
  }

  async create(
    data: HierarchieCreate
  ) {
    const response =
      await api.post<Hierarchie>(
        this.endpoint,
        data
      );

    return response.data;
  }

  async update(
    id: number,
    data: HierarchieUpdate
  ) {
    const response =
      await api.put<Hierarchie>(
        `${this.endpoint}${id}/`,
        data
      );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<HierarchieUpdate>
  ) {
    const response =
      await api.patch<Hierarchie>(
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

export default new HierarchieService();