"use client";

type Props = {
  children: React.ReactNode;
  color: string;
};

export default function WidgetIcon({
  children,
  color,
}: Props) {
  return (
    <div
      className="
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-2xl
      "
      style={{
        backgroundColor: `${color}15`,
        color,
      }}
    >
      {children}
    </div>
  );
}