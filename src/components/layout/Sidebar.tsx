"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
    Building2,
    CalendarCheck,
    ChevronDown,
    FolderOpen,
    LayoutDashboard,
    Settings,
    Shield,
    Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { ROUTES } from "@/config/routes";

interface MenuChild {
    title: string;
    href: string;
}

interface MenuItem {
    title: string;
    href?: string;
    icon: React.ElementType;
    children?: MenuChild[];
}

const menus: MenuItem[] = [
    {
        title: "Dashboard",
        href: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
    },
    {
        title: "Évènements",
        href: ROUTES.EVENEMENTS,
        icon: CalendarCheck,
    },
    {
        title: "Agents",
        href: ROUTES.AGENTS,
        icon: Users,
    },
    {
        title: "Documents",
        href: ROUTES.DOCUMENTS,
        icon: FolderOpen,
    },
    {
        title: "Organisation",
        icon: Building2,
        children: [
            {
                title: "Structures",
                href: ROUTES.STRUCTURES,
            },
            {
                title: "Unités",
                href: ROUTES.UNITES,
            },
            {
                title: "Postes",
                href: ROUTES.POSTES,
            },
        ],
    },
    {
        title: "Administration",
        icon: Shield,
        children: [
            {
                title: "Utilisateurs",
                href: ROUTES.UTILISATEURS,
            },
            {
                title: "Groupes",
                href: ROUTES.GROUPES,
            },
        ],
    },
    {
        title: "Paramètres",
        href: ROUTES.PARAMETRES,
        icon: Settings,
    },
];
export default function Sidebar() {

    const pathname = usePathname();

    const [openMenus, setOpenMenus] =
        useState<Record<string, boolean>>({});

    const isMenuActive = (
        menu: MenuItem,
    ) => {

        if (menu.href) {
            return pathname.startsWith(
                menu.href,
            );
        }

        return (
            menu.children?.some(
                (child) =>
                    pathname.startsWith(
                        child.href,
                    ),
            ) ?? false
        );

    };

    useEffect(() => {

        const opened: Record<
            string,
            boolean
        > = {};

        menus.forEach((menu) => {

            if (
                menu.children &&
                isMenuActive(menu)
            ) {

                opened[menu.title] = true;

            }

        });

        setOpenMenus(opened);

    }, [pathname]);

    const toggleMenu = (
        title: string,
    ) => {

        setOpenMenus((previous) => ({

            ...previous,

            [title]:
                !previous[title],

        }));

    };

    return (

        <aside className="flex h-screen w-72 flex-col border-r bg-sidebar">
            {/* =========================
                Header
            ========================= */}

            <div className="border-b bg-white px-6 py-6">

                <div className="flex items-center gap-4">

                    <Image
                        src="/images/sigap_logo2.png"
                        alt="SIGAP"
                        width={256}
                        height={200}
                        priority
                        className="rounded-xl"
                    />

                </div>

            </div>
          <nav className="flex-1 overflow-y-auto px-3 py-5">

            <div className="space-y-1">

                {menus.map((menu) => {

                    const Icon = menu.icon;

                    const active =
                        isMenuActive(menu);

                    if (menu.children) {

                        const opened =
                            openMenus[menu.title];

                        return (

                            <div
                                key={menu.title}
                                className="space-y-1"
                            >

                                <button
                                    type="button"
                                    onClick={() =>
                                        toggleMenu(menu.title)
                                    }
                                    className={cn(
                                        "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",

                                        active
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                                    )}
                                >

                                    <div className="flex items-center gap-3">

                                        <Icon size={20} />

                                        <span>
                                            {menu.title}
                                        </span>

                                    </div>

                                    <ChevronDown
                                        size={18}
                                        className={cn(
                                            "transition-transform duration-300",
                                            opened &&
                                                "rotate-180",
                                        )}
                                    />

                                </button>

                                <div
                                    className={cn(
                                        "overflow-hidden transition-all duration-300",
                                        opened
                                            ? "max-h-96 opacity-100"
                                            : "max-h-0 opacity-0",
                                    )}
                                >

                                    <div className="ml-5 border-l pl-4">

                                        {menu.children.map(
                                            (
                                                child,
                                            ) => {

                                                const childActive =
                                                    pathname.startsWith(
                                                        child.href,
                                                    );

                                                return (

                                                    <Link
                                                        key={
                                                            child.title
                                                        }
                                                        href={
                                                            child.href
                                                        }
                                                        className={cn(
                                                            "mt-1 block rounded-lg px-3 py-2 text-sm transition-colors",

                                                            childActive
                                                                ? "bg-primary/10 font-semibold text-primary"
                                                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                                                        )}
                                                    >

                                                        {
                                                            child.title
                                                        }

                                                    </Link>

                                                );

                                            },
                                        )}

                                    </div>

                                </div>

                            </div>

                        );

                    }

                    return (

                        <Link
                            key={menu.title}
                            href={menu.href!}
                            className={cn(
                                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",

                                active
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                            )}
                        >

                            <Icon size={20} />

                            <span>
                                {menu.title}
                            </span>

                        </Link>

                    );

                })}

            </div>

        </nav>

                    {/* =========================
                Footer
            ========================= */}

            <div className="border-t bg-white px-6 py-5">

                <div className="rounded-xl border bg-muted/40 p-4">

                    <p className="text-sm font-semibold text-foreground">
                        SIGAP
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        Système Intégré de Gestion
                        Administrative du Personnel
                    </p>

                    <div className="mt-4 flex items-center justify-between">

                        <span className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
                            Version 1.0
                        </span>

                        <span className="text-[11px] text-muted-foreground">
                            © 2026
                        </span>

                    </div>

                </div>

            </div>

        </aside>

    );

}