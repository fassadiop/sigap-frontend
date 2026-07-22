"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

import RecrutementForm from "../../components/RecrutementForm";

export default function RecrutementCreatePage() {
  const handleSubmit = () => {
    // À implémenter
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nouveau recrutement</CardTitle>
      </CardHeader>

      <CardContent>
        <RecrutementForm onSubmit={handleSubmit} />
      </CardContent>
    </Card>
  );
}