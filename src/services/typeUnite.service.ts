import { api } from "./api";

import type { PaginatedResponse } from "@/features/evenements/types/api";
import type {
  TypeUniteOrganisationnelle,
  TypeUniteOrganisationnelleCreate,
  TypeUniteOrganisationnelleUpdate,
} from "@/types/referentiel";

class TypeUniteService {
  private readonly endpoint =
    "/rh/organisation/types-unites-organisationnelles/";

  async getTypeUnites(
    params?: Record<string, unknown>
  ) {
    const response = await api.get<
      PaginatedResponse<TypeUniteOrganisationnelle>
    >(this.endpoint, {
      params,
    });

    return response.data;
  }

  async getTypeUniteById(id: number) {
    const response =
      await api.get<TypeUniteOrganisationnelle>(
        `${this.endpoint}${id}/`
      );

    return response.data;
  }

  async create(
    data: TypeUniteOrganisationnelleCreate
  ) {
    const response =
      await api.post<TypeUniteOrganisationnelle>(
        this.endpoint,
        data
      );

    return response.data;
  }

  async update(
    id: number,
    data: TypeUniteOrganisationnelleUpdate
  ) {
    const response =
      await api.put<TypeUniteOrganisationnelle>(
        `${this.endpoint}${id}/`,
        data
      );

    return response.data;
  }

  async partialUpdate(
    id: number,
    data: Partial<TypeUniteOrganisationnelleUpdate>
  ) {
    const response =
      await api.patch<TypeUniteOrganisationnelle>(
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

export default new TypeUniteService();