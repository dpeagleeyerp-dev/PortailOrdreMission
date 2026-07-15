"use client";

import { useMemo } from "react";

import {
  MODULES,
  getEnabledModules,
  getShortcutModules,
} from "@/registry/modules";

export default function useModules() {
  return useMemo(() => {
    return {
      modules: MODULES,
      enabledModules: getEnabledModules(),
      shortcutModules: getShortcutModules(),
    };
  }, []);
}