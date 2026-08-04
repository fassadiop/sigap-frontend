"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import { ArrowLeft, FileText } from "lucide-react";

import DocumentAgentForm from "@/features/documents/components/DocumentAgentForm";

import { useCreateDocument } from "@/features/documents/hooks/useCreateDocument";

import type { DocumentAgentFormValues } from "@/features/documents/schemas/document.schema";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

export default function NouveauDocumentPage() {
  const router = useRouter();

  const params = useParams();

  const agentId = Number(params.id);

  const createDocument = useCreateDocument();

  async function handleSubmit(
    values: DocumentAgentFormValues
  ) {
    const formData = new FormData();

    formData.append(
      "agent",
      String(agentId)
    );

    formData.append(
      "type_document",
      String(values.type_document)
    );

    if (values.numero_document) {
      formData.append(
        "numero_document",
        values.numero_document
      );
    }

    if (values.date_document) {
      formData.append(
        "date_document",
        values.date_document
      );
    }

    if (values.date_expiration) {
      formData.append(
        "date_expiration",
        values.date_expiration
      );
    }

    if (values.description) {
      formData.append(
        "description",
        values.description
      );
    }

    formData.append(
      "fichier",
      values.fichier
    );

    await createDocument.mutateAsync(
      formData as never
    );

    router.push(
      `/agents/${agentId}/documents`
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl space-y-8 p-8">

        {/* Retour */}

        <div>
          <Button
            asChild
            variant="outline"
          >
            <Link
              href={`/agents/${agentId}/documents`}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />

              Retour aux documents
            </Link>
          </Button>
        </div>

        {/* Header */}

        <Card className="border-0 shadow-sm">
          <CardContent className="flex items-center gap-5 py-8">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">

              <FileText className="h-8 w-8 text-blue-700" />

            </div>

            <div>

              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Nouveau document
              </h1>

              <p className="mt-2 text-slate-500">
                Ajoutez un document au dossier
                administratif de l'agent.
              </p>

            </div>

          </CardContent>
        </Card>

        {/* Formulaire */}

        <Card className="border-0 shadow-sm">

          <CardHeader>

            <CardTitle>
              Informations du document
            </CardTitle>

            <CardDescription>
              Complétez les informations puis
              importez le document.
            </CardDescription>

          </CardHeader>

          <CardContent>

            <DocumentAgentForm
              onSubmit={handleSubmit}
              isSubmitting={
                createDocument.isPending
              }
              submitLabel="Enregistrer le document"
            />

          </CardContent>

        </Card>

      </div>
    </div>
  );
}