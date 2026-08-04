"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui";

import {
  DocumentAdministratifFormValues,
} from "../schemas/document.schema";

import DocumentAdministratifForm from "./DocumentAdministratifForm";

import { DocumentService } from "@/services/document.service";

import { useStructures } from "@/features/organisation/hooks/useStructures";
import { useTypesDocuments } from "@/features/referentiels/hooks/useTypesDocuments";


interface Props {
  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function DocumentAdministratifDialog({
  open,
  onOpenChange,
}: Props) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: DocumentService.createAdministratifs,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["documents"],
      });

      onOpenChange(false);
    },
  });

  const {
    data: structures = [],
  } = useStructures();

  const {
    data: typeDocuments = [],
  } = useTypesDocuments();

    function handleSubmit(
      values: DocumentAdministratifFormValues
    ) {
      mutation.mutate(values);
    }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="w-[900px] max-w-[95vw]">

        <DialogHeader>

          <DialogTitle>
            Ajouter un document administratif
          </DialogTitle>

        </DialogHeader>

        <DocumentAdministratifForm
          typeDocuments={typeDocuments}
          structures={structures}
          loading={mutation.isPending}
          onCancel={() => onOpenChange(false)}
          onSubmit={handleSubmit}
        />

      </DialogContent>

    </Dialog>
  );
}