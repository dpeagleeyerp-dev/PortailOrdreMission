"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import {
  User,
  Mail,
  Lock,
  ArrowRight,
} from "lucide-react";

export default function InscriptionPage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const payload = {
      firstname: formData.get("firstname"),
      lastname: formData.get("lastname"),
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const response = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (response.ok) {
      toast.success(
        "Compte créé avec succès. Redirection vers la connexion..."
      );

      setTimeout(() => {
        window.location.href = "/connexion";
      }, 1500);

      return;
    }

    const data = await response.json();

    toast.error(
      data.error || "Une erreur est survenue"
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#DCE8FF] p-6">

      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-10 shadow-2xl">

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
            Création d'un compte
          </h1>

          <p className="mt-3 text-slate-500">
            Créez votre espace sécurisé afin d'utiliser
            la plateforme N.O.M.A.D
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          {/* Nom / Prénom */}

          <div className="grid gap-5 md:grid-cols-2">

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Nom
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  name="lastname"
                  required
                  placeholder="Nom"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 transition focus:border-[#000091] focus:bg-white focus:outline-none"
                />

              </div>

            </div>

            <div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Prénom
              </label>

              <div className="relative">

                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  name="firstname"
                  required
                  placeholder="Prénom"
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 transition focus:border-[#000091] focus:bg-white focus:outline-none"
                />

              </div>

            </div>

          </div>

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
                placeholder="prenom.nom@******.fr"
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
                placeholder="Choisissez un mot de passe"
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 py-3 pl-11 pr-4 transition focus:border-[#000091] focus:bg-white focus:outline-none"
              />

            </div>

          </div>

          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#000091] py-4 font-semibold text-white transition hover:scale-[1.01] hover:bg-[#1212b8] disabled:cursor-not-allowed disabled:opacity-70"
          >

            {loading ? (
              "Création du compte..."
            ) : (
              <>
                Créer mon compte

                <ArrowRight size={18} />

              </>
            )}

          </button>

        </form>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center">

          <p className="text-sm text-slate-500">
            Vous possédez déjà un compte ?
          </p>

          <Link
            href="/connexion"
            className="mt-2 inline-block font-semibold text-[#000091] transition hover:underline"
          >
            Se connecter
          </Link>

        </div>

        <div className="mt-8 text-center text-xs text-slate-400">
          GIP FORMAVIE • Conforme RGPD • Version 1.0
        </div>

      </div>

    </main>
  );
}