"use client";

import useCurrentUser from "../hooks/useCurrentUser";

import UserBadge from "./UserBadge";

type Props = {
  showBadge?: boolean;
};

export default function UserIdentity({
  showBadge = true,
}: Props) {

  const { user } = useCurrentUser();

  if (!user) return null;

  return (
    <div>

      <h3 className="font-bold text-slate-900">
        {user.firstname} {user.lastname.toUpperCase()}
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        {user.fonction ?? "Utilisateur"}
      </p>

      {showBadge && (
        <div className="mt-3">
          <UserBadge role={user.role} />
        </div>
      )}

    </div>
  );
}