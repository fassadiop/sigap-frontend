import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import hierarchieService from "@/services/hierarchie.service";

import type {
  HierarchieCreate,
  HierarchieUpdate,
} from "@/types/referentiel";

const QUERY_KEY = ["hierarchies"];

export function useHierarchies(
  params?: Record<string, unknown>
) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],

    queryFn: () =>
      hierarchieService.getHierarchies(params),
  });
}

export function useHierarchie(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],

    queryFn: () =>
      hierarchieService.getHierarchieById(id),

    enabled: !!id,
  });
}

export function useCreateHierarchie() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: HierarchieCreate) =>
      hierarchieService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateHierarchie() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: HierarchieUpdate;
    }) =>
      hierarchieService.partialUpdate(id, data),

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

export function useDeleteHierarchie() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      hierarchieService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}