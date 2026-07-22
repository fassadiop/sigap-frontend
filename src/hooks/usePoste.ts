import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import posteService from "@/services/poste.service";
import type {
  PosteCreate,
  PosteUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["postes"];

export function usePostes(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => posteService.getPostes(params),
  });
}

export function usePoste(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => posteService.getPosteById(id),
    enabled: !!id,
  });
}

export function useCreatePoste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PosteCreate) =>
      posteService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdatePoste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: PosteUpdate;
    }) => posteService.partialUpdate(id, data),

    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });

      await queryClient.invalidateQueries({
        queryKey: [...QUERY_KEY, variables.id],
      });
    },
  });
}

export function useDeletePoste() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      posteService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}