import {
  Home,
  FileText,
  Car,
  Wallet,
  Boxes,
  Monitor,
  Bot,
  Star,
  Settings,
} from "lucide-react";

export const navigation = [
  {
    label: "Hub",
    icon: Home,
    href: "/hub",
  },
  {
    label: "P.O.M.",
    icon: FileText,
    href: "/pom",
  },
  {
    label: "V.E.S.",
    icon: Car,
    href: "/ves",
  },
  {
    label: "F.R.A.I.S.E.",
    icon: Wallet,
    href: "/fraise",
  },
  {
    label: "G.S.",
    icon: Boxes,
    href: "/stocks",
  },
  {
    label: "S.I.T.",
    icon: Monitor,
    href: "/support",
  },
  {
    label: "J.A.R.V.I.S.",
    icon: Bot,
    href: "/jarvis",
  },
];

export const footer = [
  {
    label: "Favoris",
    icon: Star,
    href: "/favorites",
  },
  {
    label: "Paramètres",
    icon: Settings,
    href: "/settings",
  },
];