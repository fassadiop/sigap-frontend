"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/utilisateurs/[id]/modifier/page.tsx

Description :
    Modification d'un compte utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import UtilisateurUpdateForm from "@/components/administration/utilisateurs/UtilisateurUpdateForm";

import {
    useUtilisateur,
    useUpdateUtilisateur,
} from "@/hooks/administration/useUtilisateurs";

import type {
    UtilisateurUpdate,
} from "@/types/administration/utilisateur";

export default function ModifierUtilisateurPage() {

    const router = useRouter();

    const params = useParams();

    const id = Number(params.id);

    const {
        data: utilisateur,
        isLoading,
        isError,
    } = useUtilisateur(id);

    const updateUtilisateur =
        useUpdateUtilisateur();

    const handleSubmit = async (
        values: UtilisateurUpdate,
    ) => {

        try {

            await updateUtilisateur.mutateAsync({

                id,

                data: values,

            });

            router.push(
                `/administration/utilisateurs/${id}`,
            );

        } catch (error) {

            console.error(
                "Erreur lors de la modification :",
                error,
            );

        }

    };

    if (isLoading) {

        return (
            <p className="text-sm text-muted-foreground">
                Chargement...
            </p>
        );

    }

    if (isError || !utilisateur) {

        return (
            <p className="text-sm text-destructive">
                Impossible de charger cet utilisateur.
            </p>
        );

    }

    return (

        <div className="mx-auto max-w-4xl space-y-6">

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
                        Modifier le compte utilisateur
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Mise à jour des informations du compte.
                    </p>

                </div>

            </div>

            {updateUtilisateur.isError && (

                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">

                    <p className="text-sm text-destructive">
                        Une erreur est survenue lors de la modification.
                    </p>

                </div>

            )}

            <Card className="p-6">

                <UtilisateurUpdateForm
                    defaultValues={{
                        email:
                            utilisateur.email ?? "",
                        is_active:
                            utilisateur.is_active,
                        groupes: utilisateur.groupes.map(
                            (groupe) => groupe.id,
                        ),
                    }}
                    isSubmitting={
                        updateUtilisateur.isPending
                    }
                    onSubmit={handleSubmit}
                />

            </Card>

        </div>

    );

}