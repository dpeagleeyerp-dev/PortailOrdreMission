"use client";

import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { toast } from "sonner";

import { Mail, Lock, ArrowRight } from "lucide-react";

export default function ConnexionPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const email = formData.get("email") as string;

    const password = formData.get("password") as string;

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      toast.error("Email ou mot de passe incorrect.");
      return;
    }

    toast.success("Connexion réussie.");

    window.location.href = "/hub";
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#DCE8FF] p-6">

      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-2xl">

        {/* Logo */}

        <div className="mb-10 text-center">

          <Image
            src="/logo-nomad5.svg"
            alt="Logo POM"
            width={90}
            height={90}
            className="mx-auto"
            priority
          />

          <h1 className="mt-6 text-3xl font-bold text-[#000091]">
            HUB N.O.M.A.D
          </h1>

          <p className="mt-3 text-slate-500">
            Connectez-vous à votre espace sécurisé
            </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Email */}

          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Adresse e-mail
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                name="email"
                required
                placeholder="prenom.nom@formavie.fr"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 transition focus:border-[#000091] focus:bg-white focus:outline-none"
              />

            </div>

          </div>

          {/* Mot de passe */}

          <div>

            <label className="mb-2 block text-sm font-medium text-slate-700">
              Mot de passe
            </label>

            <div className="relative">

              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="password"
                name="password"
                required
                placeholder="••••••••••••"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 transition focus:border-[#000091] focus:bg-white focus:outline-none"
              />

            </div>

          </div>

          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#000091] py-4 font-semibold text-white transition hover:scale-[1.01] hover:bg-[#1212b8] disabled:cursor-not-allowed disabled:opacity-70"
          >

            {loading ? (
              "Connexion..."
            ) : (
              <>
                Se connecter

                <ArrowRight size={18} />
              </>
            )}

          </button>

        </form>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center">

          <p className="text-sm text-slate-500">

            Vous n'avez pas encore de compte ?

          </p>

          <Link
            href="/inscription"
            className="mt-2 inline-block font-semibold text-[#000091] transition hover:underline"
          >

            Créer un compte

          </Link>

        </div>

        <div className="mt-8 text-center text-xs text-slate-400">

          GIP FORMAVIE • Conforme RGPD • Version 1.0

        </div>

      </div>

    </main>
  );
}