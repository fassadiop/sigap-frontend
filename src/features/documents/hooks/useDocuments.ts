import { useQuery } from "@tanstack/react-query";

import { DocumentService } from "@/services/document.service";

export function useDocuments(
  search?: string,
  page = 1
) {
  return useQuery({
    queryKey: ["documents", { search, page }],
    queryFn: () =>
      DocumentService.getDocuments(
        search,
        page
      ),
  });
}