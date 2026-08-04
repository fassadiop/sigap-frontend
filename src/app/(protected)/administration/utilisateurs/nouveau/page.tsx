"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/utilisateurs/nouveau/page.tsx

Description :
    Création d'un compte utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import UtilisateurForm from "@/components/administration/utilisateurs/UtilisateurForm";

import { useCreateUtilisateur } from "@/hooks/administration/useUtilisateurs";

import type {
    UtilisateurCreate,
    UtilisateurResponse,
} from "@/types/administration/utilisateur";

export default function NouveauUtilisateurPage() {

    const router = useRouter();

    const createUtilisateur =
        useCreateUtilisateur();

    const [resultat, setResultat] =
        useState<UtilisateurResponse | null>(
            null,
        );

    const handleSubmit = async (
        values: UtilisateurCreate,
    ) => {

        try {

            const utilisateur =
                await createUtilisateur.mutateAsync(
                    values,
                );

            setResultat(utilisateur);

        } catch (error) {

            console.error(
                "Erreur lors de la création de l'utilisateur :",
                error,
            );

        }

    };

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
                        Nouveau compte utilisateur
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Création d'un compte utilisateur SGCP.
                    </p>

                </div>

            </div>

            {createUtilisateur.isError && (

                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">

                    <p className="text-sm text-destructive">
                        Une erreur est survenue lors de la création du compte.
                    </p>

                </div>

            )}

            {resultat && (

                <div className="rounded-lg border border-green-500/40 bg-green-50 p-4">

                    <h3 className="font-semibold text-green-700">
                        Compte créé avec succès
                    </h3>

                    <div className="mt-3 space-y-1 text-sm">

                        <p>
                            <strong>Utilisateur :</strong>{" "}
                            {resultat.username}
                        </p>

                        <p>
                            <strong>Mot de passe provisoire :</strong>{" "}
                            <code className="rounded bg-white px-2 py-1">
                                {resultat.password}
                            </code>
                        </p>

                    </div>

                    <div className="mt-4">

                        <Button
                            onClick={() =>
                                router.push(
                                    `/administration/utilisateurs/${resultat.id}`,
                                )
                            }
                        >
                            Consulter le compte
                        </Button>

                    </div>

                </div>

            )}

            <Card className="p-6">

                <UtilisateurForm
                    isSubmitting={
                        createUtilisateur.isPending
                    }
                    onSubmit={handleSubmit}
                />

            </Card>

        </div>

    );

}