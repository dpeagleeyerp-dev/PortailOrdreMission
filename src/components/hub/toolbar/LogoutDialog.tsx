"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function LogoutDialog({
  open,
  onOpenChange,
}: Props) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={onOpenChange}
    >
      <Dialog.Portal>

        <Dialog.Overlay
          className="
          fixed
          inset-0
          z-50
          bg-black/40
          backdrop-blur-sm
          animate-in
          fade-in
          "
        />

        <Dialog.Content
          className="
          fixed
          left-1/2
          top-1/2
          z-50
          w-[430px]
          max-w-[92vw]
          -translate-x-1/2
          -translate-y-1/2
          rounded-[30px]
          bg-white
          p-8
          shadow-2xl
          animate-in
          zoom-in-95
          "
        >

          <div className="flex flex-col items-center">

            <div
              className="
              mb-6
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-full
              bg-red-50
              "
            >
              <LogOut
                size={30}
                className="text-[#E1000F]"
              />
            </div>

            <Dialog.Title
              className="
              text-3xl
              font-black
              text-[#000091]
              "
            >
              Déconnexion
            </Dialog.Title>

            <Dialog.Description
              className="
              mt-4
              max-w-sm
              text-center
              leading-7
              text-slate-500
              "
            >
              Voulez-vous vraiment vous
              déconnecter de <strong>NOMAD</strong> ?

              <br />
              <br />

              Cette action mettra fin à votre
              session et vous redirigera vers
              la page de connexion.
            </Dialog.Description>

          </div>

          <div
            className="
            mt-10
            flex
            justify-end
            gap-4
            "
          >

            <button
              onClick={() => onOpenChange(false)}
              className="
              rounded-xl
              border
              border-slate-200
              px-6
              py-3
              font-medium
              transition
              hover:bg-slate-100
              "
            >
              Annuler
            </button>

            <button
              onClick={() =>
                signOut({
                  callbackUrl: "/connexion",
                })
              }
              className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-[#E1000F]
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-[#C9000D]
              "
            >
              <LogOut size={18} />

              Déconnexion
            </button>

          </div>

        </Dialog.Content>

      </Dialog.Portal>
    </Dialog.Root>
  );
}