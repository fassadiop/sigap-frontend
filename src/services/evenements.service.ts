import { api } from "./api";

export class EvenementService {
  async create(data: unknown) {
    const response = await api.post(
      "/rh/carriere/evenements/",
      data
    );

    return response.data;
  }
}

export default new EvenementService();