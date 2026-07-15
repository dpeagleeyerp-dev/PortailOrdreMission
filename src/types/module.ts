import { LucideIcon } from "lucide-react";

export interface NomadModule {

  id: string;

  code: string;

  name: string;

  description: string;

  icon: LucideIcon;

  route: string;

  enabled: boolean;

  comingSoon: boolean;

  color: string;

  category:
    | "Métier"
    | "Support"
    | "Administration";
}