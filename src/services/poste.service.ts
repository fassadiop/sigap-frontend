import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Poste,
  PosteCreate,
  PosteUpdate,
} from "@/types/referentiel";

class PosteService {
  private readonly endpoint =
    "/rh/organisation/postes/";

  async getPostes(params?: Record<string, unknown>) {
    const response = await api.get<
      PaginatedResponse<Poste>
    >(this.endpoint, {
      params,
    });

    return response.data;
  }

  async getPosteById(id: number) {
    const response = await api.get<Poste>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: PosteCreate) {
    const response = await api.post<Poste>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: PosteUpdate
  ) {
    const response = await api.put<Poste>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<PosteUpdate>
  ) {
    const response = await api.patch<Poste>(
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

export default new PosteService();