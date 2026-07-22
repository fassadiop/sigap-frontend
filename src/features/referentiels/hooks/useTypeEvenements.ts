import { useQuery } from "@tanstack/react-query";

import typeEvenementService from "@/services/type-evenement.service";

export function useTypeEvenements() {
  return useQuery({
    queryKey: ["types-evenements"],
    queryFn: () => typeEvenementService.list(),
  });
}