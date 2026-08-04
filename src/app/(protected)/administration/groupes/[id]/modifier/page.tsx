"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/groupes/[id]/modifier/page.tsx

Description :
    Modification d'un groupe.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useRouter, useParams } from "next/navigation";

import { ArrowLeft } from "lucide-react";

import {
    Button,
    Card,
} from "@/components/ui";

import GroupeForm from "@/components/administration/groupes/GroupeForm";

import {
    useGroupe,
    useUpdateGroupe,
} from "@/hooks/administration/useGroupes";

import type {
    GroupeUpdate,
} from "@/types/administration/groupe";

export default function ModifierGroupePage() {

    const router = useRouter();

    const params = useParams();

    const id = Number(
        params.id,
    );

    const {
        data: groupe,
        isLoading,
        isError,
    } = useGroupe(id);

    const updateGroupe =
        useUpdateGroupe();

    const handleSubmit = async (
        values: GroupeUpdate,
    ) => {

        try {

            await updateGroupe.mutateAsync({

                id,

                data: values,

            });

            router.push(
                `/administration/groupes/${id}`,
            );

        } catch (error) {

            console.error(error);

        }

    };

        if (isLoading) {

        return (
            <p className="text-sm text-muted-foreground">
                Chargement...
            </p>
        );

    }

    if (isError || !groupe) {

        return (
            <p className="text-sm text-destructive">
                Impossible de charger le groupe.
            </p>
        );

    }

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
                        Modifier le groupe
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Modifier les informations et les permissions du groupe.
                    </p>

                </div>

            </div>

            {updateGroupe.isError && (

                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">

                    <p className="text-sm text-destructive">
                        Une erreur est survenue lors de la modification du groupe.
                    </p>

                </div>

            )}

            <Card className="p-6">

                <GroupeForm
                    defaultValues={{
                        name: groupe.name,
                        permissions: groupe.permissions.map(
                            (permission) =>
                                permission.id,
                        ),
                    }}
                    onSubmit={handleSubmit}
                    isSubmitting={
                        updateGroupe.isPending
                    }
                />

            </Card>

        </div>

    );
}