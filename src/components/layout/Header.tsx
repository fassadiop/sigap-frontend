"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  LogOut,
  Search,
  User,
  UserCircle2,
} from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

import { useAuthStore } from "@/store/auth.store";
import { ROUTES } from "@/config/routes";

export default function Header() {

  const router = useRouter();
  const pathname = usePathname();

  const user = useAuthStore(
    (state) => state.user
  );

  const logout = useAuthStore(
    (state) => state.logout
  );

  const handleLogout = () => {
    logout();
    router.replace(ROUTES.LOGIN);
  };

  const displayName =
    user?.first_name || user?.last_name
      ? `${user.first_name} ${user.last_name}`.trim()
      : user?.username || "Utilisateur";

  const role = user?.is_superuser
    ? "Super administrateur"
    : user?.is_staff
      ? "Administrateur"
      : "Utilisateur";

  const getPageTitle = () => {
    if (pathname === ROUTES.DASHBOARD) {
      return "Tableau de bord";
    }

    if (pathname.startsWith(ROUTES.AGENTS)) {
      return "Agents";
    }

    if (pathname.startsWith(ROUTES.CARRIERE)) {
      return "Carrière";
    }

    if (pathname.startsWith(ROUTES.ORGANISATION)) {
      return "Organisation";
    }

    if (pathname.startsWith(ROUTES.REFERENTIELS)) {
      return "Référentiels";
    }

    if (pathname.startsWith(ROUTES.CONGES)) {
      return "Congés";
    }

    if (pathname.startsWith(ROUTES.ABSENCES)) {
      return "Absences";
    }

    if (pathname.startsWith(ROUTES.DOCUMENTS)) {
      return "Documents";
    }

    if (pathname.startsWith(ROUTES.AUDIT)) {
      return "Audit";
    }

    if (pathname.startsWith(ROUTES.PARAMETRES)) {
      return "Paramètres";
    }

    if (pathname.startsWith(ROUTES.PROFIL)) {
      return "Mon profil";
    }

    return "SGCP";
  };

  const pageTitle = getPageTitle();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-background px-6">

      {/* Partie gauche */}

      <div className="flex items-center gap-6">

        <div>
          <h1 className="text-xl font-semibold">
            {pageTitle}
          </h1>

          <p className="text-sm text-muted-foreground">
            Système de Gestion de Carrière du Personnel
          </p>
        </div>

        <div className="flex w-80 items-center gap-2">

          <Search className="h-5 w-5 text-muted-foreground" />

          <Input
            placeholder="Rechercher..."
            className="border-0 shadow-none focus-visible:ring-0"
          />

        </div>

      </div>

      {/* Partie droite */}

      <div className="flex items-center gap-3">

        <Button
          variant="ghost"
          size="icon"
        >
          <Bell className="h-5 w-5" />
        </Button>

        {/* Profil utilisateur */}

        <div className="group relative">

          <button
            type="button"
            className="flex items-center gap-3 rounded-xl border px-3 py-2 transition-colors hover:bg-muted"
          >
            <UserCircle2 className="h-9 w-9 text-primary" />

            <div className="hidden text-left md:block">

              <p className="text-sm font-semibold">
                {displayName}
              </p>

              <p className="text-xs text-muted-foreground">
                {user?.email || role}
              </p>

            </div>

            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </button>

          {/* Menu */}

          <div className="invisible absolute right-0 top-full z-50 mt-2 w-64 translate-y-1 rounded-xl border bg-background p-2 opacity-0 shadow-lg transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">

            <div className="border-b px-3 py-3">

              <p className="text-sm font-semibold">
                {displayName}
              </p>

              <p className="mt-1 truncate text-xs text-muted-foreground">
                {user?.email}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {role}
              </p>

            </div>

            <div className="py-2">

              <button
                type="button"
                onClick={() => router.push(ROUTES.PROFIL)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                <User className="h-4 w-4" />
                Mon profil
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted"
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </button>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}