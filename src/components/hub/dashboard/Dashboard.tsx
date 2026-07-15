"use client";

import DashboardLayout from "./layout";

import TodayWidget from "@/components/widgets/Today";
import AssistantWidget from "@/components/widgets/Assistant";
import FavoritesWidget from "@/components/widgets/Favorites";
import ActivityWidget from "@/components/widgets/Activity";

export default function Dashboard() {
  return (
    <DashboardLayout

      top={

        <TodayWidget />

      }

      left={

        <>
          <AssistantWidget />
          <ActivityWidget />
        </>

      }

      right={

        <FavoritesWidget />

      }

    />
  );
}