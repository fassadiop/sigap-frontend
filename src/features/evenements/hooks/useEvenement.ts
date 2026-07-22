import { useQuery } from "@tanstack/react-query";

import { evenementService } from "../services/evenement.service";

export function useEvenement(id: number) {
  return useQuery({
    queryKey: ["evenements", id],
    queryFn: () => evenementService.retrieve(id),
    enabled: !!id,
  });
}