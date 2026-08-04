"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/groupes/nouveau/page.tsx

Description :
    Création d'un groupe.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import GroupeForm from "@/components/administration/groupes/GroupeForm";

import { useCreateGroupe } from "@/hooks/administration/useGroupes";

import type {
    GroupeCreate,
} from "@/types/administration/groupe";

export default function NouveauGroupePage() {

    const router = useRouter();

    const createGroupe =
        useCreateGroupe();

    const handleSubmit = async (
        values: GroupeCreate,
    ) => {

        try {

            const groupe =
                await createGroupe.mutateAsync(
                    values,
                );

            router.push(
                `/administration/groupes/${groupe.id}`,
            );

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="mx-auto max-w-6xl space-y-6">

            <div className="flex items-center gap-4">

                <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => router.back()}
                >

                    <ArrowLeft className="h-4 w-4" />

                </Button>

                <div>

                    <h1 className="text-2xl font-semibold">
                        Nouveau groupe
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Créer un nouveau groupe
                        d'administration.
                    </p>

                </div>

            </div>

            {createGroupe.isError && (

                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">

                    <p className="text-sm text-destructive">
                        Une erreur est survenue lors de la création du groupe.
                    </p>

                </div>

            )}

            <Card className="p-6">

                <GroupeForm
                    onSubmit={handleSubmit}
                    isSubmitting={
                        createGroupe.isPending
                    }
                />

            </Card>

        </div>

    );
}