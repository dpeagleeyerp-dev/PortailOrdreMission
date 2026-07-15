"use client";

import {
  FileCheck2,
  Car,
  Wallet,
  Clock3,
} from "lucide-react";

import Widget, {
  WidgetFooter,
  WidgetIcon,
} from "@/components/widget";

import { colors } from "@/themes/colors";

const activities = [
  {
    icon: FileCheck2,
    color: colors.primary,
    title: "Ordre de mission validé",
    date: "Aujourd'hui • 09:42",
  },
  {
    icon: Car,
    color: colors.success,
    title: "Réservation confirmée",
    date: "Aujourd'hui • 08:10",
  },
  {
    icon: Wallet,
    color: colors.danger,
    title: "Frais en attente",
    date: "Hier • 17:15",
  },
];

export default function ActivityWidget() {
  return (
    <Widget
      title="Activité récente"
      subtitle="Dernières opérations"
      accent={colors.primary}
    >
      <div className="space-y-5">

        {activities.map((activity) => {

          const Icon = activity.icon;

          return (

            <div
              key={activity.title}
              className="flex items-center gap-4"
            >

              <WidgetIcon color={activity.color}>

                <Icon size={20} />

              </WidgetIcon>

              <div className="flex-1">

                <p className="font-semibold">

                  {activity.title}

                </p>

                <p className="text-sm text-slate-500">

                  {activity.date}

                </p>

              </div>

            </div>

          );

        })}

        <WidgetFooter>

          <button className="font-semibold text-[#000091]">

            Voir tout →

          </button>

        </WidgetFooter>

      </div>
    </Widget>
  );
}