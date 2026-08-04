import { useQuery } from "@tanstack/react-query";

import { getTypeInaptitudeMedicales } from "../services/type-inaptitude-medicale";

export function useTypeInaptitudeMedicales() {
  return useQuery({
    queryKey: ["types-inaptitudes-medicales"],

    queryFn: getTypeInaptitudeMedicales,
  });
}