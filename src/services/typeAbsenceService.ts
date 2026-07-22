import { api } from "./api";

import type { TypeAbsence } from "../types/typeAbsence";

export const TypeAbsenceService = {
  async list(): Promise<TypeAbsence[]> {
    const response = await api.get(
      "/rh/referentiels/types-absences/"
    );

    return response.data.results ?? response.data;
  },
};