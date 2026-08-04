// src/features/auth/components/LoginForm.tsx

"use client";

import { FormEvent, useState } from "react";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button, Input } from "@/components/ui";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";

export default function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const response = await AuthService.login({
        username,
        password,
      });

      const { access, refresh } = response.data;

      login(access, refresh);

      router.push("/dashboard");
    } catch {
      setError("Nom d'utilisateur ou mot de passe incorrect.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-6"
    >
      {/* ======================== */}
      {/* Nom d'utilisateur */}
      {/* ======================== */}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">
          Nom d'utilisateur
        </label>

        <div className="relative">
          <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <Input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            placeholder="Saisissez votre identifiant"
            required
            className="h-12 rounded-xl border-slate-300 pl-12 focus:border-blue-600 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* ======================== */}
      {/* Mot de passe */}
      {/* ======================== */}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">
          Mot de passe
        </label>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <Input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            placeholder="Votre mot de passe"
            required
            className="h-12 rounded-xl border-slate-300 pl-12 pr-12 focus:border-blue-600 focus:ring-blue-600"
          />

          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5" />
            ) : (
              <Eye className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* ======================== */}
      {/* Options */}
      {/* ======================== */}

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-600">
          <input
            type="checkbox"
            className="rounded border-slate-300"
          />

          Se souvenir de moi
        </label>

        <button
          type="button"
          className="font-medium text-blue-700 hover:underline"
        >
          Mot de passe oublié ?
        </button>
      </div>

      {/* ======================== */}
      {/* Erreur */}
      {/* ======================== */}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* ======================== */}
      {/* Bouton */}
      {/* ======================== */}

      <Button
        type="submit"
        disabled={isLoading}
        className="h-12 w-full rounded-xl bg-gradient-to-r from-[#123C73] to-[#0A2445] text-base font-semibold shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
      >
        {isLoading ? "Connexion en cours..." : "Se connecter"}
      </Button>

      {/* ======================== */}
      {/* Footer */}
      {/* ======================== */}

      <p className="text-center text-xs leading-6 text-slate-500">
        En vous connectant, vous accédez à une plateforme sécurisée dédiée à la
        gestion de la carrière des agents de l'administration.
      </p>
    </form>
  );
}