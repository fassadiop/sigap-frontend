"use client";

import { useMemo } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import DocumentAgentForm from "@/features/documents/components/DocumentAgentForm";
import { useCreateDocument } from "@/features/documents/hooks/useCreateDocument";
import type { DocumentAgentFormValues } from "@/features/documents/schemas/document.schema";

interface DocumentDialogProps {
  agentId: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export default function DocumentDialog({
  agentId,
  open,
  onOpenChange,
  onSuccess,
}: DocumentDialogProps) {
  const createDocument = useCreateDocument();

  const isSubmitting = useMemo(
    () => createDocument.isPending,
    [createDocument.isPending]
  );

  async function handleSubmit(values: DocumentAgentFormValues) {
  await createDocument.mutateAsync({
    agent: agentId,
    type_document: values.type_document,
    numero_document: values.numero_document,
    date_document: values.date_document,
    date_expiration: values.date_expiration,
    description: values.description,
    fichier: values.fichier,
  });

  onOpenChange(false);
  onSuccess?.();
}

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            Nouveau document
          </DialogTitle>

          <DialogDescription>
            Ajoutez un document au dossier administratif de l'agent.
          </DialogDescription>
        </DialogHeader>

        <DocumentAgentForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Enregistrer le document"
        />
      </DialogContent>
    </Dialog>
  );
}