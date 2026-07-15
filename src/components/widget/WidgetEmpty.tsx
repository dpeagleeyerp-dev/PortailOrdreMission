"use client";

type Props = {
  message: string;
};

export default function WidgetEmpty({
  message,
}: Props) {
  return (
    <div
      className="
      flex
      items-center
      justify-center
      rounded-2xl
      bg-slate-50
      p-10
      text-slate-400
      "
    >
      {message}
    </div>
  );
}