import { api } from "@/services/api";

import type { TypeInaptitudeMedicale } from "../types/type-inaptitude-medicale";

export async function getTypeInaptitudeMedicales(): Promise<
  TypeInaptitudeMedicale[]
> {
  const { data } = await api.get(
    "/rh/referentiels/types-inaptitudes-medicales/"
  );

  return data.results;
}