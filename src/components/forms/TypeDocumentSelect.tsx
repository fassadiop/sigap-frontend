"use client";

import { BaseSelect } from "../selects";

import { useTypesDocuments } from "@/hooks/useTypesDocuments";

interface TypeDocumentSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function TypeDocumentSelect({
  id = "type_document",
  name = "type_document",
  value,
  disabled = false,
  onChange,
}: TypeDocumentSelectProps) {
  const { data, isLoading } = useTypesDocuments();

  const options =
    data?.map((typeDocument) => ({
      value: typeDocument.id,
      label: `${typeDocument.code} - ${typeDocument.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un type de document"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}