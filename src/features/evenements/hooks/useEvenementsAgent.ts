"use client";

import { useQuery } from "@tanstack/react-query";

import evenementService from "../services/evenement.service";

export function useEvenementsAgent(agentId?: number) {
  return useQuery({
    queryKey: ["evenements", "agent", agentId],
    queryFn: () => evenementService.getByAgent(agentId!),
    enabled: !!agentId,
  });
}