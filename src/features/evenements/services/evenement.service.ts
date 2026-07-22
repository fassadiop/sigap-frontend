import { api } from "@/services/api";
import { PaginatedResponse } from "../types/api";

import {
  Evenement,
  EvenementCreate,
  EvenementUpdate,
} from "../types/evenement";

const BASE_URL = "/rh/carriere/evenements/";

export const evenementService = {
  async list(params?: Record<string, unknown>) {
    const { data } = await api.get<PaginatedResponse<Evenement>>(
      BASE_URL,
      {
        params,
      }
    );

    return data;
  },

  async retrieve(id: number) {
    const { data } = await api.get<Evenement>(
      `${BASE_URL}${id}/`
    );

    return data;
  },

  async create(payload: EvenementCreate) {
    const { data } = await api.post<Evenement>(
      BASE_URL,
      payload
    );

    return data;
  },

  async update(
    id: number,
    payload: EvenementUpdate
  ) {
    const { data } = await api.put<Evenement>(
      `${BASE_URL}${id}/`,
      payload
    );

    return data;
  },

  async partialUpdate(
    id: number,
    payload: Partial<EvenementUpdate>
  ) {
    const { data } = await api.patch<Evenement>(
      `${BASE_URL}${id}/`,
      payload
    );

    return data;
  },

  async delete(id: number) {
    await api.delete(`${BASE_URL}${id}/`);
  },

  async valider(id: number) {
    const { data } = await api.post<Evenement>(
        `${BASE_URL}${id}/valider/`
    );

    return data;
  }
};