"use client";

import {
  Mail,
  ShieldCheck,
  User,
  UserCircle2,
} from "lucide-react";

import { Card } from "@/components/ui/Card";
import { useAuthStore } from "@/store/auth.store";

export default function ProfilPage() {
  const user = useAuthStore(
    (state) => state.user
  );

  if (!user) {
    return (
      <Card className="p-6">
        <p className="text-sm text-muted-foreground">
          Chargement du profil...
        </p>
      </Card>
    );
  }

  const displayName =
    user.first_name || user.last_name
      ? `${user.first_name} ${user.last_name}`.trim()
      : user.username;

  const role = user.is_superuser
    ? "Super administrateur"
    : user.is_staff
      ? "Administrateur"
      : "Utilisateur";

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      {/* En-tête */}

      <div>
        <h1 className="text-2xl font-semibold">
          Mon profil
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Informations relatives à votre compte SGCP
        </p>
      </div>

      {/* Identité */}

      <Card className="p-6">
        <div className="flex items-center gap-5">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
            <UserCircle2 className="h-12 w-12 text-primary" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              {displayName}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              @{user.username}
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm font-medium">
              <ShieldCheck className="h-4 w-4" />
              {role}
            </div>
          </div>

        </div>
      </Card>

      {/* Informations */}

      <div className="grid gap-6 md:grid-cols-2">

        <Card className="p-6">
          <div className="flex items-start gap-4">

            <div className="rounded-lg bg-muted p-3">
              <User className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Nom d'utilisateur
              </p>

              <p className="mt-1 font-medium">
                {user.username}
              </p>
            </div>

          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">

            <div className="rounded-lg bg-muted p-3">
              <Mail className="h-5 w-5" />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">
                Adresse e-mail
              </p>

              <p className="mt-1 break-all font-medium">
                {user.email || "Non renseignée"}
              </p>
            </div>

          </div>
        </Card>

      </div>

      {/* Informations du compte */}

      <Card className="p-6">

        <h2 className="text-lg font-semibold">
          Informations du compte
        </h2>

        <div className="mt-6 divide-y">

          <div className="flex items-center justify-between py-4 first:pt-0">
            <span className="text-sm text-muted-foreground">
              Identifiant utilisateur
            </span>

            <span className="text-sm font-medium">
              #{user.id}
            </span>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-sm text-muted-foreground">
              Prénom
            </span>

            <span className="text-sm font-medium">
              {user.first_name || "Non renseigné"}
            </span>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-sm text-muted-foreground">
              Nom
            </span>

            <span className="text-sm font-medium">
              {user.last_name || "Non renseigné"}
            </span>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-sm text-muted-foreground">
              Rôle
            </span>

            <span className="text-sm font-medium">
              {role}
            </span>
          </div>

          <div className="flex items-center justify-between py-4">
            <span className="text-sm text-muted-foreground">
              Accès administration
            </span>

            <span className="text-sm font-medium">
              {user.is_staff ? "Oui" : "Non"}
            </span>
          </div>

          <div className="flex items-center justify-between py-4 last:pb-0">
            <span className="text-sm text-muted-foreground">
              Super utilisateur
            </span>

            <span className="text-sm font-medium">
              {user.is_superuser ? "Oui" : "Non"}
            </span>
          </div>

        </div>

      </Card>

    </div>
  );
}