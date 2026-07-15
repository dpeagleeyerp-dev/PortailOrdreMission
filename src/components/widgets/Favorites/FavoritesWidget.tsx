"use client";

import {
  Star,
  ExternalLink,
} from "lucide-react";

import Widget, {
  WidgetIcon,
} from "@/components/widget";

import { colors } from "@/themes/colors";

const favorites = [

  "P.O.M.",

  "Chorus Pro",

  "Arena",

  "Webmail",

];

export default function FavoritesWidget() {

  return (

    <Widget
      title="Favoris"
      subtitle="Vos raccourcis"
      accent="#7A4DD8"
    >

      <div className="space-y-3">

        {

          favorites.map((item)=>(

            <button

              key={item}

              className="
              flex
              w-full
              items-center
              gap-4
              rounded-2xl
              border
              border-slate-100
              p-4
              text-left
              transition
              hover:bg-slate-50
              "

            >

              <WidgetIcon color="#7A4DD8">

                <Star size={18}/>

              </WidgetIcon>

              <span className="flex-1">

                {item}

              </span>

              <ExternalLink size={18}/>

            </button>

          ))

        }

      </div>

    </Widget>

  );

}