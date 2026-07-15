"use client";

import WidgetHeader from "./WidgetHeader";
import WidgetBody from "./WidgetBody";

type Props = {
  title: string;
  subtitle?: string;
  color?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Widget({
  title,
  subtitle,
  color,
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
        hover:-translate-y-1
        hover:shadow-lg
        ${className}
      `}
    >
      {color && (
        <span
          className="absolute left-0 top-0 h-full w-1"
          style={{
            backgroundColor: color,
          }}
        />
      )}

      <WidgetHeader
        title={title}
        subtitle={subtitle}
        color={color}
      />

      <WidgetBody>
        {children}
      </WidgetBody>
    </section>
  );
}