"use client";

import { useRouter } from "next/navigation";

import RecrutementForm from "./RecrutementForm";
import { RecrutementFormData } from "./recrutement.schema";
import { useCreerRecrutement } from "./useCreerRecrutement";

export default function RecrutementCreatePage() {
  const router = useRouter();

  const mutation = useCreerRecrutement();

  const handleSubmit = async (
    data: RecrutementFormData
  ) => {
    try {
      await mutation.mutateAsync(data);

      // TODO : notification de succès

      router.push("/evenements/recrutements");
    } catch (error) {
      console.error(error);

      // TODO : notification d'erreur
    }
  };

  return (
    <RecrutementForm
      onSubmit={handleSubmit}
      isSubmitting={mutation.isPending}
      onCancel={() => router.back()}
    />
  );
}