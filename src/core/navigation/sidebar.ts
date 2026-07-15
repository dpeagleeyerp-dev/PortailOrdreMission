import {
  FileText,
  Car,
  Wallet,
  Boxes,
  MonitorSmartphone,
  Home,
} from "lucide-react";

export const sidebarItems = [
  {
    label: "Accueil",
    href: "/hub",
    icon: Home,
  },
  {
    label: "P.O.M.",
    href: "/modules/pom",
    icon: FileText,
  },
  {
    label: "V.E.S.",
    href: "/modules/ves",
    icon: Car,
  },
  {
    label: "F.D.M.",
    href: "/modules/fdm",
    icon: Wallet,
  },
  {
    label: "G.S.",
    href: "/modules/gs",
    icon: Boxes,
  },
  {
    label: "S.I.T.",
    href: "/modules/sit",
    icon: MonitorSmartphone,
  },
];