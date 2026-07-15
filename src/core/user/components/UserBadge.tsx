"use client";

import formatRole from "../utils/formatRole";

type Props = {
  role?: string;
};

export default function UserBadge({
  role,
}: Props) {
  return (
    <span
      className="
      inline-flex
      rounded-full
      bg-[#000091]/10
      px-3
      py-1
      text-xs
      font-semibold
      text-[#000091]
      "
    >
      {formatRole(role)}
    </span>
  );
}