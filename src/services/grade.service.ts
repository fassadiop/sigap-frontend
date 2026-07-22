import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  Grade,
  GradeCreate,
  GradeUpdate,
} from "@/types/referentiel";

class GradeService {
  private readonly endpoint = "/rh/referentiels/grades/";

  async getGrades(params?: Record<string, unknown>) {
    const response = await api.get<PaginatedResponse<Grade>>(
      this.endpoint,
      {
        params,
      }
    );

    return response.data;
  }

  async getGradeById(id: number) {
    const response = await api.get<Grade>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: GradeCreate) {
    const response = await api.post<Grade>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: GradeUpdate
  ) {
    const response = await api.put<Grade>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<GradeUpdate>
  ) {
    const response = await api.patch<Grade>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async delete(id: number) {
    await api.delete(`${this.endpoint}${id}/`);
  }
}

export default new GradeService();