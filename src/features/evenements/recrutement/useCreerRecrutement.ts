import { useMutation } from "@tanstack/react-query";

import { creerRecrutement } from "./recrutement.service";

export function useCreerRecrutement() {
  return useMutation({
    mutationFn: creerRecrutement,
  });
}