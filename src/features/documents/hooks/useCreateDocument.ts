import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  DocumentService,
  type CreateDocumentPayload,
} from "@/services/document.service";

export function useCreateDocument() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      payload: CreateDocumentPayload
    ) => DocumentService.create(payload),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: [
          "documents",
          variables.agent,
        ],
      });

      queryClient.invalidateQueries({
        queryKey: [
          "agents",
          variables.agent,
          "documents",
        ],
      });
    },
  });
}