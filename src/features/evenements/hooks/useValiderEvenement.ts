import { useMutation, useQueryClient } from "@tanstack/react-query";

import { evenementService } from "../services/evenement.service";

export function useValiderEvenement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: evenementService.valider,

    onSuccess: async (_, id) => {
      await queryClient.invalidateQueries({
        queryKey: ["evenements"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["evenement", id],
      });
    },
  });
}