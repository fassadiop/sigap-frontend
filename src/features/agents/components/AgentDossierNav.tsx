"use client";

import {
  UserRound,
  Briefcase,
  FolderOpen,
  CalendarDays,
  Clock3,
  ShieldAlert,
  Award,
  GraduationCap,
  ClipboardCheck,
  BriefcaseMedical,
} from "lucide-react";

import { cn } from "@/lib/utils";

export type AgentDossierSection =
  | "general"
  | "carriere"
  | "documents"
  | "medical"
  | "conges"
  | "absences"
  | "sanctions"
  | "decorations"
  | "formations"
  | "evaluations";

interface AgentDossierNavProps {
  activeSection: AgentDossierSection;
  onSectionChange: (section: AgentDossierSection) => void;
}

const sections = [
  {
    id: "general",
    label: "Vue générale",
    icon: UserRound,
  },
  {
    id: "carriere",
    label: "Carrière",
    icon: Briefcase,
  },
  {
    id: "documents",
    label: "Documents",
    icon: FolderOpen,
  },
  {
    id: "medical",
    label: "Dossier médical",
    icon: BriefcaseMedical,
  },
  {
    id: "conges",
    label: "Congés",
    icon: CalendarDays,
  },
  {
    id: "absences",
    label: "Absences",
    icon: Clock3,
  },
  {
    id: "sanctions",
    label: "Sanctions",
    icon: ShieldAlert,
  },
  {
    id: "decorations",
    label: "Décorations",
    icon: Award,
  },
  {
    id: "formations",
    label: "Formations",
    icon: GraduationCap,
  },
  {
    id: "evaluations",
    label: "Évaluations",
    icon: ClipboardCheck,
  },
] as const;

export default function AgentDossierNav({
  activeSection,
  onSectionChange,
}: AgentDossierNavProps) {
  return (
    <div className="overflow-x-auto border-b">
      <nav className="flex min-w-max gap-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const active = activeSection === section.id;

          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onSectionChange(section.id)}
              className={cn(
                "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                active
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {section.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}