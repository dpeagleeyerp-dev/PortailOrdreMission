"use client";

export default function ShortcutSkeleton() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="
            flex
            w-20
            animate-pulse
            flex-col
            items-center
            gap-2
          "
        >
          <div className="h-9 w-9 rounded-xl bg-slate-200" />

          <div className="h-3 w-14 rounded bg-slate-200" />
        </div>
      ))}
    </>
  );
}