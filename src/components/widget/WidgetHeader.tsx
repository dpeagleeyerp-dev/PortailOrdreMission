"use client";

import WidgetMenu from "./WidgetMenu";

type Props = {
  title: string;
  subtitle?: string;
  accent: string;
};

export default function WidgetHeader({
  title,
  subtitle,
  accent,
}: Props) {
  return (
    <div className="flex items-start justify-between px-8 pt-7">

      <div>

        <h2
          className="text-2xl font-black"
          style={{
            color: accent,
          }}
        >
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">
            {subtitle}
          </p>
        )}

      </div>

      <WidgetMenu />

    </div>
  );
}