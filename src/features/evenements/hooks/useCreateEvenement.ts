// src/features/evenements/hooks/useCreateEvenement.ts

import { useMutation } from "@tanstack/react-query";

import evenementService from "@/services/evenements.service";

export function useCreateEvenement() {
  return useMutation({
    mutationFn: (data: unknown) =>
      evenementService.create(data),
  });
}