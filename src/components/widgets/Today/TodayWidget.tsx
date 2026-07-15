"use client";

import {
  CalendarDays,
  FileText,
  Car,
  Wallet,
  ArrowRight,
} from "lucide-react";

import Widget from "@/components/widget";
import WidgetIcon from "@/components/widget/WidgetIcon";
import WidgetFooter from "@/components/widget/WidgetFooter";

import { colors } from "@/themes/colors";

const items = [
  {
    icon: FileText,
    label: "Ordres de mission",
    value: 2,
  },
  {
    icon: Car,
    label: "Réservations",
    value: 1,
  },
  {
    icon: Wallet,
    label: "Frais en attente",
    value: 3,
  },
];

export default function TodayWidget() {
  return (
    <Widget
      title="Aujourd'hui"
      subtitle="Vos tâches du jour"
      accent={colors.success}
    >
      <div className="space-y-4">

        {items.map((item) => {

          const Icon = item.icon;

          return (

            <div
              key={item.label}
              className="
              flex
              items-center
              gap-4
              rounded-2xl
              border
              border-slate-100
              p-4
              transition
              hover:bg-slate-50
              "
            >

              <WidgetIcon color={colors.success}>

                <Icon size={20} />

              </WidgetIcon>

              <div className="flex-1">

                <p className="font-semibold">

                  {item.label}

                </p>

                <p className="text-sm text-slate-500">

                  Aujourd'hui

                </p>

              </div>

              <span
                className="
                text-3xl
                font-black
                text-[#000091]
                "
              >

                {item.value}

              </span>

            </div>

          );

        })}

        <WidgetFooter>

          <button
            className="
            flex
            items-center
            gap-2
            font-semibold
            text-[#000091]
            transition
            hover:gap-3
            "
          >

            Voir le détail

            <ArrowRight size={18} />

          </button>

        </WidgetFooter>

      </div>
    </Widget>
  );
}