import {
  Car,
  CheckCircle2,
  FileText,
  Plane,
} from "lucide-react";

import DashboardCard from "./DashboardCard";
import RecentActivity from "./RecentActivity";
import QuickActions from "./QuickActions";

export default function Dashboard() {
  return (
    <div>

      <h2 className="mb-8 text-3xl font-bold text-[#000091]">

        Tableau de bord

      </h2>

      <div className="grid gap-6 xl:grid-cols-4">

        <DashboardCard
          title="Demandes OM"
          value={12}
          subtitle="En cours"
          icon={FileText}
          color="#3B82F6"
        />

        <DashboardCard
          title="OM validés"
          value={28}
          subtitle="Ce mois"
          icon={CheckCircle2}
          color="#22C55E"
        />

        <DashboardCard
          title="Véhicules"
          value={7}
          subtitle="Réservés"
          icon={Car}
          color="#9333EA"
        />

        <DashboardCard
          title="Trajets"
          value={19}
          subtitle="À venir"
          icon={Plane}
          color="#F97316"
        />

      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[2fr_1fr]">

        <RecentActivity />

        <QuickActions />

      </div>

    </div>
  );
}