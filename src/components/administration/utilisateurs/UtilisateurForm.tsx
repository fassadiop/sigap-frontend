"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/components/administration/utilisateurs/UtilisateurForm.tsx

Description :
    Formulaire de création/modification
    d'un utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AgentSelect from "@/components/selects/AgentSelect";

import FormActions from "@/components/forms/FormActions";
import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";

import GroupeCheckboxList from "@/components/administration/groupes/GroupeCheckboxList";

import {
    UtilisateurSchema,
    UtilisateurFormData,
} from "@/schemas/administration/utilisateur.schema";

import type {
    UtilisateurCreate,
} from "@/types/administration/utilisateur";

interface UtilisateurFormProps {
    defaultValues?: Partial<UtilisateurFormData>;
    isSubmitting?: boolean;
    onSubmit: (
        values: UtilisateurCreate,
    ) => Promise<void>;
}

export default function UtilisateurForm({
    defaultValues,
    isSubmitting = false,
    onSubmit,
}: UtilisateurFormProps) {

    const form = useForm<UtilisateurFormData>({
        resolver: zodResolver(
            UtilisateurSchema,
        ),
        defaultValues: {
            agent: 0,
            groupes: [],
            ...defaultValues,
        },
    });

    const submit = async (
        values: UtilisateurFormData,
    ) => {
        await onSubmit(values);
    };

        return (

        <form
            onSubmit={form.handleSubmit(submit)}
            className="space-y-6"
        >

            <FormSection
                title="Informations du compte"
                description="Sélectionnez l'agent puis le ou les groupes."
                columns={1}
            >

                <FormField
                    id="agent"
                    label="Agent"
                    required
                    error={
                        form.formState.errors.agent?.message
                    }
                >

                    <AgentSelect
                        value={form.watch("agent") || null}
                        onChange={(value) =>
                            form.setValue(
                                "agent",
                                value ?? 0,
                                {
                                    shouldValidate: true,
                                },
                            )
                        }
                    />

                </FormField>

                <FormField
                    label="Groupes"
                    required
                    error={
                        form.formState.errors.groupes?.message
                    }
                >

                    <GroupeCheckboxList
                        value={form.watch("groupes")}
                        onChange={(value) =>
                            form.setValue(
                                "groupes",
                                value,
                                {
                                    shouldValidate: true,
                                },
                            )
                        }
                    />

                </FormField>

            </FormSection>

                        <FormActions
                isSubmitting={isSubmitting}
                submitLabel="Créer le compte"
            />

        </form>

    );
}