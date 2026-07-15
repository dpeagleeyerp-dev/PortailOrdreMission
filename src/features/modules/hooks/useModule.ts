"use client";

import { getModule } from "@/registry/modules";

export default function useModule(id: string) {
  return getModule(id);
}