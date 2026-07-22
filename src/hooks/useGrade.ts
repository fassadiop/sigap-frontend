import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import gradeService from "@/services/grade.service";
import type { GradeCreate, GradeUpdate } from "@/types/referentiel";

const QUERY_KEY = ["grades"];

export function useGrades(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: [...QUERY_KEY, params],
    queryFn: () => gradeService.getGrades(params),
  });
}

export function useGrade(id: number) {
  return useQuery({
    queryKey: [...QUERY_KEY, id],
    queryFn: () => gradeService.getGradeById(id),
    enabled: !!id,
  });
}

export function useCreateGrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: GradeCreate) =>
      gradeService.create(data),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}

export function useUpdateGrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: GradeUpdate;
    }) => gradeService.partialUpdate(id, data),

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

export function useDeleteGrade() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) =>
      gradeService.delete(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEY,
      });
    },
  });
}