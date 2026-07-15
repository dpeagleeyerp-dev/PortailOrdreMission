"use client";

export default function CurrentDate() {
  const date = new Date();

  const formatted = date.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });

  return (
    <div
      className="
      flex
      items-center
      gap-2
      rounded-xl
      px-3
      py-2
      text-sm
      font-medium
      text-slate-600
      hover:bg-slate-100
      transition
      "
    >
      📅

      <span>

        {formatted}

      </span>
    </div>
  );
}