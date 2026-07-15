"use client";

import * as Popover from "@radix-ui/react-popover";

import {
  UserCard,
} from "@/core/user";

import UserPopover from "./UserPopover";

export default function UserMenu() {

  return (

    <Popover.Root>

      <Popover.Trigger asChild>

        <button
          className="
          rounded-2xl
          border
          border-slate-200
          bg-white
          px-4
          py-3
          shadow-sm
          transition-all
          hover:border-[#000091]
          hover:shadow-md
          "
        >

          <UserCard compact />

        </button>

      </Popover.Trigger>

      <UserPopover />

    </Popover.Root>

  );

}