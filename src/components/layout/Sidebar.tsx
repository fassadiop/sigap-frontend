"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Building2,
  BookOpen,
  CalendarDays,
  Clock3,
  FolderOpen,
  Shield,
  Settings,
  CalendarCheck,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/config/routes";

const menus = [
  { title: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { title: "Evènements", href: ROUTES.EVENEMENTS, icon: CalendarCheck },
  { title: "Agents", href: ROUTES.AGENTS, icon: Users },
  { title: "Carrière", href: ROUTES.CARRIERE, icon: Briefcase },
  { title: "Organisation", href: ROUTES.ORGANISATION, icon: Building2 },
  { title: "Référentiels", href: ROUTES.REFERENTIELS, icon: BookOpen },
  { title: "Congés", href: ROUTES.CONGES, icon: CalendarDays },
  { title: "Absences", href: ROUTES.ABSENCES, icon: Clock3 },
  { title: "Documents", href: ROUTES.DOCUMENTS, icon: FolderOpen },
  { title: "Audit", href: ROUTES.AUDIT, icon: Shield },
  { title: "Paramètres", href: ROUTES.PARAMETRES, icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r bg-sidebar">

      {/* Logo */}

      <div className="border-b p-6">

        <h1 className="text-2xl font-bold text-primary">
          SGCP
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Gestion de Carrière du Personnel
        </p>

      </div>

      {/* Menu */}

      <nav className="flex-1 space-y-1 p-4">

        {menus.map((item) => {

          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",

                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon size={20} />

              <span>{item.title}</span>

            </Link>
          );
        })}

      </nav>

      {/* Footer */}

      <div className="border-t p-5">

        <p className="text-xs text-muted-foreground">
          SGCP v1.0
        </p>

      </div>

    </aside>
  );
}