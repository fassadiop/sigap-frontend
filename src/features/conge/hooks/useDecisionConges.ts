import { useQuery } from "@tanstack/react-query";
import {
  decisionCongeService,
  DecisionConge,
} from "@/features/conge/services/decisionCongeService";

export function useDecisionConges() {
  return useQuery<DecisionConge[]>({
    queryKey: ["decision-conges"],
    queryFn: () => decisionCongeService.list(),
  });
}