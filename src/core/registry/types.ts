import { LucideIcon } from "lucide-react";

export type UserRole =
  | "ADMIN"
  | "DIRECTEUR"
  | "ASSISTANTE"
  | "AGENT";

export interface ModuleDefinition {
  id: string;
  code: string;
  fruit: string;
  name: string;
  description: string;

  route: string;

  icon: LucideIcon;

  color: string;

  available: boolean;

  order: number;

  roles: UserRole[];
}