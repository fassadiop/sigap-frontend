"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/components/administration/groupes/GroupeForm.tsx

Description :
    Formulaire de création et de modification
    des groupes.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormActions from "@/components/forms/FormActions";
import FormField from "@/components/forms/FormField";
import FormSection from "@/components/forms/FormSection";

import { Input } from "@/components/ui";

import PermissionCheckboxList from "@/components/administration/groupes/PermissionCheckboxList";

import {
    GroupeSchema,
    GroupeFormData,
} from "@/schemas/administration/groupe.schema";

import type {
    GroupeCreate,
} from "@/types/administration/groupe";

interface GroupeFormProps {

    defaultValues?: Partial<GroupeFormData>;

    isSubmitting?: boolean;

    onSubmit: (
        values: GroupeCreate,
    ) => Promise<void>;

}

export default function GroupeForm({

    defaultValues,

    isSubmitting = false,

    onSubmit,

}: GroupeFormProps) {

    const form =
        useForm<GroupeFormData>({

            resolver: zodResolver(
                GroupeSchema,
            ),

            defaultValues: {

                name: "",

                permissions: [],

                ...defaultValues,

            },

        });

        const submit = async (
            values: GroupeFormData,
        ) => {

            await onSubmit(values);

        };

            return (

                <form
                    onSubmit={form.handleSubmit(submit)}
                    className="space-y-6"
                >

                    <FormSection
                        title="Informations du groupe"
                        description="Définissez le nom et les permissions du groupe."
                        columns={1}
                    >

                        <FormField
                            id="name"
                            label="Nom"
                            required
                            error={
                                form.formState.errors.name?.message
                            }
                        >

                            <Input
                                id="name"
                                value={form.watch("name")}
                                onChange={(event) =>
                                    form.setValue(
                                        "name",
                                        event.target.value,
                                        {
                                            shouldValidate: true,
                                        },
                                    )
                                }
                                placeholder="Ex : Responsable RH"
                            />

                        </FormField>

                        <FormField
                            label="Permissions"
                            required
                            error={
                                form.formState.errors.permissions?.message
                            }
                        >

                            <PermissionCheckboxList
                                value={form.watch("permissions")}
                                onChange={(value) =>
                                    form.setValue(
                                        "permissions",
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
                submitLabel="Enregistrer"
            />

        </form>

    );
}