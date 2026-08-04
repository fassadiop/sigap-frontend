import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Unite,
  UniteCreate,
  UniteUpdate,
} from "@/types/referentiel";

class UniteService {
  private readonly endpoint =
    "/rh/organisation/unites-organisationnelles/";

  async getUnites(params?: Record<string, unknown>) {
    const response = await api.get<
      PaginatedResponse<Unite>
    >(this.endpoint, {
      params,
    });

    return response.data;
  }

  async getUniteById(id: number) {
    const response = await api.get<Unite>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: UniteCreate) {
    const response = await api.post<Unite>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: UniteUpdate
  ) {
    const response = await api.put<Unite>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<UniteUpdate>
  ) {
    const response = await api.patch<Unite>(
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

export default new UniteService();