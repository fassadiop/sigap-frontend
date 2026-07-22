import { useMutation, useQueryClient } from "@tanstack/react-query";

import { evenementService } from "../services/evenement.service";

export function useUpdateEvenement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Parameters<
        typeof evenementService.partialUpdate
      >[1];
    }) => evenementService.partialUpdate(id, data),

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: ["evenements"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["evenements", variables.id],
      });
    },
  });
}