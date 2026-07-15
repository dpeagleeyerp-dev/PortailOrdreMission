import pom from "./pom";
import fraise from "./fraise";
import jarvis from "./jarvis";
import ananas from "./ananas";

import type { ModuleDefinition } from "@/types/module";

export const MODULES: ModuleDefinition[] = [
  pom,
  fraise,
  ananas,
  jarvis,
];

export function getModule(id: string) {
  return MODULES.find((module) => module.id === id);
}

export function getEnabledModules() {
  return MODULES.filter((module) => module.enabled);
}

export function getShortcutModules() {
  return MODULES.filter((module) => module.shortcut);
}

export function getCategory(category: string) {
  return MODULES.filter(
    (module) => module.category === category
  );
}