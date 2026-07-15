"use client";

type Props = {
  value: string;
};

export default function WidgetBadge({
  value,
}: Props) {
  return (
    <span
      className="
      rounded-full
      bg-[#000091]/10
      px-3
      py-1
      text-xs
      font-bold
      text-[#000091]
      "
    >
      {value}
    </span>
  );
}