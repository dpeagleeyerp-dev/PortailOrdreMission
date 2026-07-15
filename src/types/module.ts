import type { LucideIcon } from "lucide-react";

export interface ModuleDefinition {

  id: string;

  name: string;

  description: string;

  href: string;

  color: string;

  icon: LucideIcon;

  category: string;

  shortcut: boolean;

  enabled: boolean;

}