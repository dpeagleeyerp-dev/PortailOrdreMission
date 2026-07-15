"use client";

import getInitials from "../utils/getInitials";

type Props = {
  firstname?: string;
  lastname?: string;
  size?: "sm" | "md" | "lg";
};

export default function UserAvatar({
  firstname,
  lastname,
  size = "md",
}: Props) {

  const sizes = {
    sm: "h-10 w-10 text-sm",
    md: "h-12 w-12 text-base",
    lg: "h-16 w-16 text-xl",
  };

  return (
    <div
      className={`
        ${sizes[size]}
        flex
        items-center
        justify-center
        rounded-full
        bg-[#000091]
        font-bold
        text-white
      `}
    >
      {getInitials(firstname, lastname)}
    </div>
  );
}