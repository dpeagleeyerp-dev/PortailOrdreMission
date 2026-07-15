"use client";

import { UserAvatar } from "..";
import UserIdentity from "./UserIdentity";
import useCurrentUser from "../hooks/useCurrentUser";

type Props = {
  compact?: boolean;
};

export default function UserCard({
  compact = false,
}: Props) {

  const { user } = useCurrentUser();

  if (!user) return null;

  return (

    <div
      className={`
        flex
        items-center
        gap-4

        ${compact ? "" : "rounded-2xl border border-slate-200 bg-white p-5"}
      `}
    >

      <UserAvatar
        firstname={user.firstname}
        lastname={user.lastname}
        size={compact ? "md" : "lg"}
      />

      <UserIdentity />

    </div>

  );

}