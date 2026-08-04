import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  TypeStructure,
  TypeStructureCreate,
  TypeStructureUpdate,
} from "@/types/referentiel";

class TypeStructureService {
  private readonly endpoint =
    "/rh/organisation/types-structures/";

  async getTypeStructures(
    params?: Record<string, unknown>
  ) {
    const response = await api.get<
      PaginatedResponse<TypeStructure>
    >(this.endpoint, {
      params,
    });

    return response.data;
  }

  async getTypeStructureById(id: number) {
    const response = await api.get<TypeStructure>(
      `${this.endpoint}${id}/`
    );

    return response.data;
  }

  async create(data: TypeStructureCreate) {
    const response = await api.post<TypeStructure>(
      this.endpoint,
      data
    );

    return response.data;
  }

  async update(
    id: number,
    data: TypeStructureUpdate
  ) {
    const response = await api.put<TypeStructure>(
      `${this.endpoint}${id}/`,
      data
    );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<TypeStructureUpdate>
  ) {
    const response = await api.patch<TypeStructure>(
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

export default new TypeStructureService();