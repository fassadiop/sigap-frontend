import { api } from "./api";

import type { TypeConge } from "@/types/typeConge";

export const TypeCongeService = {
  async list(): Promise<TypeConge[]> {
    const response = await api.get("/rh/referentiels/types-conges/");

    return response.data.results ?? response.data;
  },
};