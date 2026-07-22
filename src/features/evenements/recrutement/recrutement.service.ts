import { api } from "@/services/api";

import { RecrutementFormData } from "./recrutement.schema";

export async function creerRecrutement(
  data: RecrutementFormData
) {
  const response = await api.post(
    "/carriere/recrutements/",
    data
  );

  return response.data;
}