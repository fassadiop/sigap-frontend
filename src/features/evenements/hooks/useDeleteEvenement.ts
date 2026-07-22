import { useMutation, useQueryClient } from "@tanstack/react-query";

import { evenementService } from "../services/evenement.service";

export function useDeleteEvenement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: evenementService.delete,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["evenements"],
      });
    },
  });
}