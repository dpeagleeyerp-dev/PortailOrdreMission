"use client";

import { useSession } from "next-auth/react";

import type { CurrentUser } from "../types/user";

export default function useCurrentUser() {
  const { data, status } = useSession();

  return {
    user: (data?.user as CurrentUser) ?? null,

    loading: status === "loading",

    authenticated: status === "authenticated",
  };
}