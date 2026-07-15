"use client";

export default function CurrentTime() {
  const date = new Date();

  const time = date.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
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
      🕒

      <span>

        {time}

      </span>
    </div>
  );
}