import Image from "next/image";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-white">

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 py-10">

        <div className="grid w-full max-w-7xl overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">

          {/* ========================= */}
          {/* Partie gauche */}
          {/* ========================= */}

          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0E3768] via-[#123C73] to-[#0A2445] p-14 text-white">

            {/* Décor */}
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-yellow-400/10 blur-3xl" />

            {/* Logo */}

            <div>

              <Image
                src="/images/logo-sgcp.png"
                alt="SGCP"
                width={520}
                height={180}
                priority
                className="w-full max-w-md"
              />

              <div className="mt-10 h-px bg-white/20" />

              <p className="mt-10 text-lg leading-8 text-slate-100">
                Plateforme numérique de gestion intégrale de la carrière des
                agents de l'administration.
              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span>Gestion des événements de carrière</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span>Gestion documentaire sécurisée</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span>Suivi des affectations et des postes</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span>Tableaux de bord RH décisionnels</span>
                </div>

                <div className="flex items-center gap-3">
                  <div />
                </div>

              </div>

            </div>

            {/* Bas */}

            <div className="border-t border-white/15 pt-8">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm uppercase tracking-[0.1em] text-slate-300">
                    République du Sénégal
                  </p>

                  <p className="mt-2 text-lg">
                    Direction des Pêches maritimes
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-slate-300">
                    Version 1.0
                  </p>

                  <p className="text-sm text-slate-300">
                    © 2026
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ========================= */}
          {/* Partie droite */}
          {/* ========================= */}

          <div className="flex items-center justify-center bg-white p-12 lg:p-20">

            <div className="w-full max-w-md">

              <div className="mb-10 text-center">

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                  Authentification
                </span>

                <h1 className="mt-6 text-4xl font-bold text-slate-900">
                  Connexion
                </h1>

                <p className="mt-3 text-slate-500">
                  Connectez-vous avec votre matricule et votre mot de passe
                  pour accéder à votre espace sécurisé.
                </p>

              </div>

              <LoginForm />

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}