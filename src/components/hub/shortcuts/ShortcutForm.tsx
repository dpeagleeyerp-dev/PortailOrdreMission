"use client";

import { useMemo } from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import getFavicon from "@/features/shortcuts/utils/getFavicon";

const schema = z.object({
  title: z.string().min(2, "Le nom est obligatoire."),
  url: z.string().url("URL invalide."),
});

type Form = z.infer<typeof schema>;

type Props = {
  close: () => void;
};

export default function ShortcutForm({
  close,
}: Props) {
  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      url: "https://",
    },
  });

  const url = watch("url");

  const favicon = useMemo(() => {
    try {
      return getFavicon(url);
    } catch {
      return "";
    }
  }, [url]);

  async function onSubmit(data: Form) {
    try {
      const response = await fetch("/api/shortcuts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: data.title,
          url: data.url,
          icon: getFavicon(data.url),
          color: "#000091",
        }),
      });

      if (!response.ok) {
        throw new Error("Impossible d'ajouter le raccourci.");
      }

      close();

      // Le rechargement sera géré ensuite par le hook useShortcuts()
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <div>
        <label className="font-medium">
          Nom
        </label>

        <input
          {...register("title")}
          className="mt-2 w-full rounded-xl border p-3"
        />

        {errors.title && (
          <p className="mt-1 text-sm text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>

      <div>
        <label className="font-medium">
          URL
        </label>

        <input
          {...register("url")}
          className="mt-2 w-full rounded-xl border p-3"
        />

        {errors.url && (
          <p className="mt-1 text-sm text-red-600">
            {errors.url.message}
          </p>
        )}
      </div>

      {favicon && (
        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-slate-50
            p-3
          "
        >
          <img
            src={favicon}
            alt="Favicon"
            className="h-8 w-8"
          />

          <div>
            Prévisualisation
          </div>
        </div>
      )}

      <div
        className="
          flex
          justify-end
          gap-3
          pt-4
        "
      >
        <button
          type="button"
          onClick={close}
          className="rounded-xl border px-5 py-2"
        >
          Annuler
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="
            rounded-xl
            bg-[#000091]
            px-5
            py-2
            text-white
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {isSubmitting
            ? "Ajout..."
            : "Ajouter"}
        </button>
      </div>
    </form>
  );
}