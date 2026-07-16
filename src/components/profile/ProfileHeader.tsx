"use client";

import {
  UserAvatar,
  UserBadge,
  useCurrentUser,
} from "@/core/user";

import { useProfile } from "./ProfileContext";

export default function ProfileHeader() {
  const { user } = useCurrentUser();

  const {
    editing,
    setEditing,
  } = useProfile();

  if (!user) {
    return null;
  }

  function handleClick() {
    // Premier clic : on passe en mode édition
    if (!editing) {
      setEditing(true);
      return;
    }

    // Deuxième clic : on soumet le formulaire
    document
      .querySelector("form")
      ?.requestSubmit();
  }

  return (
    <section
      className="
      rounded-[36px]
      border
      border-slate-200
      bg-white
      p-10
      shadow-sm
      "
    >
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-8">

          <UserAvatar
            firstname={user.firstname}
            lastname={user.lastname}
            size="lg"
          />

          <div>

            <h1
              className="
              text-4xl
              font-black
              text-[#000091]
              "
            >
              {user.firstname} {user.lastname}
            </h1>

            <p
              className="
              mt-2
              text-lg
              text-slate-500
              "
            >
              {user.fonction ?? "Utilisateur"}
            </p>

            <div className="mt-4">
              <UserBadge role={user.role} />
            </div>

          </div>

        </div>

        <button
          type="button"
          onClick={handleClick}
          className={`
            rounded-xl
            px-6
            py-3
            font-semibold
            text-white
            transition

            ${
              editing
                ? "bg-green-600 hover:bg-green-700"
                : "bg-[#000091] hover:bg-[#00006F]"
            }
          `}
        >
          {editing ? "Enregistrer" : "Modifier le profil"}
        </button>

      </div>
    </section>
  );
}