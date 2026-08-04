import { useQuery } from "@tanstack/react-query";

import {
  decisionCongeService,
  DecisionConge,
} from "@/features/conge/services/decisionCongeService";

export function useDecisionConges(
  params?: Record<string, unknown>,
) {
  return useQuery<DecisionConge[]>({
    queryKey: [
      "decision-conges",
      params,
    ],

    queryFn: () =>
      decisionCongeService.list(
        params,
      ),

    enabled: !!params?.agent,
  });
}