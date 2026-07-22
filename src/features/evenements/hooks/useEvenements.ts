import { useQuery } from "@tanstack/react-query";

import { evenementService } from "../services/evenement.service";

export function useEvenements(
  page: number = 1,
  search?: string
) {
  return useQuery({
    queryKey: ["evenements", { page, search }],
    queryFn: () =>
      evenementService.list({
        page,
        ...(search ? { search } : {}),
      }),
  });
}