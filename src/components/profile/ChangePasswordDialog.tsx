"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";
import { toast } from "sonner";

export default function ChangePasswordDialog() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleSubmit() {
    if (newPassword !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas.");
      return;
    }

    const response = await fetch("/api/user/password", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        currentPassword,
        newPassword,
      }),
    });

    if (!response.ok) {
      toast.error("Impossible de modifier le mot de passe.");
      return;
    }

    toast.success("Mot de passe modifié avec succès.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <Dialog.Root>

      <Dialog.Trigger asChild>

        <button
          className="
          rounded-xl
          bg-[#000091]
          px-5
          py-2
          font-medium
          text-white
          transition
          hover:opacity-90
          "
        >
          Modifier
        </button>

      </Dialog.Trigger>

      <Dialog.Portal>

        <Dialog.Overlay
          className="
          fixed
          inset-0
          bg-black/40
          "
        />

        <Dialog.Content
          className="
          fixed
          left-1/2
          top-1/2
          w-[420px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-2xl
          bg-white
          p-8
          shadow-xl
          "
        >

          <Dialog.Title
            className="text-2xl font-bold text-[#000091]"
          >
            Modifier le mot de passe
          </Dialog.Title>

          <div className="mt-6 space-y-5">

            <input
              type="password"
              placeholder="Mot de passe actuel"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />

            <input
              type="password"
              placeholder="Nouveau mot de passe"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />

            <input
              type="password"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />

          </div>

          <div className="mt-8 flex justify-end gap-3">

            <Dialog.Close asChild>

              <button
                className="
                rounded-xl
                border
                px-5
                py-2
                "
              >
                Annuler
              </button>

            </Dialog.Close>

            <button
              onClick={handleSubmit}
              className="
              rounded-xl
              bg-[#000091]
              px-5
              py-2
              text-white
              "
            >
              Modifier
            </button>

          </div>

        </Dialog.Content>

      </Dialog.Portal>

    </Dialog.Root>
  );
}