import { ReactNode } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";
import AuthProvider from "@/providers/AuthProvider";

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({
  children,
}: AppLayoutProps) {
  return (
    <AuthProvider>
      <div className="flex h-screen bg-background">

        {/* Sidebar */}

        <Sidebar />

        {/* Contenu */}

        <div className="flex flex-1 flex-col overflow-hidden">

          {/* Header */}

          <Header />

          {/* Page */}

          <main className="flex-1 overflow-y-auto bg-muted/30 p-6">
            {children}
          </main>

        </div>

      </div>
    </AuthProvider>
  );
}