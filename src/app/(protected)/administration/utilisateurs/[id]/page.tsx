"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/utilisateurs/[id]/page.tsx

Description :
    Consultation d'un compte utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useParams, useRouter } from "next/navigation";
import { Power, KeyRound, ArrowLeft, UserCog } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import { useUtilisateur } from "@/hooks/administration/useUtilisateurs";

import { useState } from "react";

import {
    useResetPasswordUtilisateur,
} from "@/hooks/administration/useUtilisateurs";

import {
    useChangerStatutUtilisateur,
} from "@/hooks/administration/useUtilisateurs";

export default function UtilisateurDetailPage() {

    const router = useRouter();

    const params = useParams();

    const id = Number(params.id);

    const {
        data: utilisateur,
        isLoading,
        isError,
    } = useUtilisateur(id);

    const resetPassword =
        useResetPasswordUtilisateur();

    const changerStatut =
    useChangerStatutUtilisateur();

    const [nouveauMotDePasse, setNouveauMotDePasse] =
        useState<string | null>(null);

    const handleResetPassword = async () => {

        try {

            const resultat =
                await resetPassword.mutateAsync(id);

            setNouveauMotDePasse(
                resultat.password,
            );

        } catch (error) {

            console.error(
                "Erreur lors de la réinitialisation du mot de passe.",
                error,
            );

        }

    };

    const handleChangerStatut = async () => {

        try {

            await changerStatut.mutateAsync(id);

            router.refresh();

        } catch (error) {

            console.error(
                "Erreur lors du changement de statut.",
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

        <div className="mx-auto max-w-5xl space-y-6">

            <div className="flex items-center gap-4">

                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className="h-4 w-4" />
                </Button>

                <div>

                    <h1 className="text-2xl font-semibold">
                        Compte utilisateur
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Consultation du compte.
                    </p>

                </div>

            </div>

            <Card className="p-6">

                <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">

                        <UserCog className="h-7 w-7" />

                    </div>

                    <div>

                        <h2 className="text-xl font-semibold">
                            {utilisateur.first_name} {utilisateur.last_name}
                        </h2>

                        <p className="text-muted-foreground">
                            {utilisateur.username}
                        </p>

                    </div>

                </div>

            </Card>

            <Card className="p-6 space-y-4">

                <div>

                    <span className="font-medium">
                        Email
                    </span>

                    <p>
                        {utilisateur.email || "-"}
                    </p>

                </div>

                <div>

                    <span className="font-medium">
                        Groupes
                    </span>

                    <p>
                        {utilisateur.groupes
                        .map((groupe) => groupe.name)
                        .join(", ")}
                    </p>

                </div>

                <div>

                    <span className="font-medium">
                        Statut
                    </span>

                    <p>
                        {utilisateur.is_active
                            ? "Actif"
                            : "Inactif"}
                    </p>

                </div>

                <div>

                    <span className="font-medium">
                        Super utilisateur
                    </span>

                    <p>
                        {utilisateur.is_superuser
                            ? "Oui"
                            : "Non"}
                    </p>

                </div>

                <div>

                    <span className="font-medium">
                        Dernière connexion
                    </span>

                    <p>
                        {utilisateur.last_login ??
                            "Jamais connecté"}
                    </p>

                </div>

                <div>

                    <span className="font-medium">
                        Date de création
                    </span>

                    <p>
                        {utilisateur.date_joined}
                    </p>

                </div>

            </Card>

                {nouveauMotDePasse && (

                    <Card className="border-green-500 bg-green-50 p-6">

                        <h3 className="font-semibold text-green-700">
                            Mot de passe réinitialisé
                        </h3>

                        <p className="mt-2 text-sm">
                            Nouveau mot de passe :
                        </p>

                        <code className="mt-3 block rounded bg-white p-3 text-lg font-bold">
                            {nouveauMotDePasse}
                        </code>

                    </Card>

                )}

            <div className="flex justify-end gap-3">

                <Button
                    variant="outline"
                    onClick={handleChangerStatut}
                    disabled={changerStatut.isPending}
                >

                    <Power className="mr-2 h-4 w-4" />

                    {utilisateur.is_active
                        ? "Désactiver"
                        : "Activer"}

                </Button>

                <Button
                    variant="outline"
                    onClick={handleResetPassword}
                    disabled={resetPassword.isPending}
                >

                    <KeyRound className="mr-2 h-4 w-4" />

                    Réinitialiser le mot de passe

                </Button>

                <Button
                    variant="outline"
                    onClick={() =>
                        router.push(
                            `/administration/utilisateurs/${id}/modifier`
                        )
                    }
                >
                    Modifier
                </Button>

            </div>

        </div>

    );

}