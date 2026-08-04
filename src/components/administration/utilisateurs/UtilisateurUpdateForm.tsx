"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/components/administration/utilisateurs/UtilisateurUpdateForm.tsx

Description :
    Formulaire de modification
    d'un utilisateur.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormActions from "@/components/forms/FormActions";
import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";
import GroupeCheckboxList from "@/components/administration/groupes/GroupeCheckboxList";

import { Checkbox } from "@/components/ui";
import { Input } from "@/components/ui";

import {
    UtilisateurUpdate,
} from "@/types/administration/utilisateur";

import {
    UtilisateurUpdateSchema,
    UtilisateurUpdateFormData,
} from "@/schemas/administration/utilisateur-update.schema";

interface UtilisateurUpdateFormProps {

    defaultValues: UtilisateurUpdateFormData;

    isSubmitting?: boolean;

    onSubmit: (
        values: UtilisateurUpdate,
    ) => Promise<void>;

}

export default function UtilisateurUpdateForm({

    defaultValues,

    isSubmitting = false,

    onSubmit,

}: UtilisateurUpdateFormProps) {

    const form =
        useForm<UtilisateurUpdateFormData>({

            resolver: zodResolver(
                UtilisateurUpdateSchema,
            ),

            defaultValues,

        });

    const submit = async (
        values: UtilisateurUpdateFormData,
    ) => {

        await onSubmit(values);

    };

        return (

        <form
            onSubmit={form.handleSubmit(submit)}
            className="space-y-6"
        >

            <FormSection
                title="Compte utilisateur"
                description="Modifier les informations du compte."
                columns={1}
            >

                <FormField
                    id="email"
                    label="Adresse e-mail"
                    error={
                        form.formState.errors.email?.message
                    }
                >

                    <Input
                        id="email"
                        type="email"
                        value={
                            form.watch("email") ?? ""
                        }
                        onChange={(event) =>
                            form.setValue(
                                "email",
                                event.target.value,
                                {
                                    shouldValidate: true,
                                },
                            )
                        }
                    />

                </FormField>

                <FormField
                    label="Compte actif"
                >

                    <label className="flex items-center gap-3">

                        <Checkbox
                            checked={form.watch("is_active")}
                            onChange={(event) =>
                                form.setValue(
                                    "is_active",
                                    event.target.checked,
                                )
                            }
                        />

                        <span>
                            Autoriser la connexion
                        </span>

                    </label>

                </FormField>

                <FormField
                    label="Groupes"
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
                submitLabel="Enregistrer les modifications"
            />

        </form>

    );
}