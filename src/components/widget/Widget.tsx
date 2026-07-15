"use client";

import WidgetHeader from "./WidgetHeader";
import WidgetBody from "./WidgetBody";

type Props = {
  title: string;
  subtitle?: string;
  accent?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Widget({
  title,
  subtitle,
  accent = "#000091",
  children,
  className = "",
}: Props) {
  return (
    <section
      className={`
      relative
      overflow-hidden
      rounded-[30px]
      border
      border-slate-200
      bg-white
      shadow-sm
      transition-all
      duration-300
      hover:shadow-xl
      ${className}
      `}
    >

      <span
        className="absolute left-0 top-0 h-full w-1"
        style={{
          background: accent,
        }}
      />

      <WidgetHeader
        title={title}
        subtitle={subtitle}
        accent={accent}
      />

      <WidgetBody>

        {children}

      </WidgetBody>

      <WidgetIcon color="#18753C">

      <CalendarDays/>

      </WidgetIcon>

    </section>
  );
}