"use client";

type Props = {
  top: React.ReactNode;
  left: React.ReactNode;
  right: React.ReactNode;
};

export default function DashboardLayout({
  top,
  left,
  right,
}: Props) {
  return (
    <section className="mt-10 space-y-6">

      {top}

      <div
        className="
        grid
        gap-6
        xl:grid-cols-[2fr_1fr]
        "
      >

        <div className="space-y-6">

          {left}

        </div>

        <div className="space-y-6">

          {right}

        </div>

      </div>

    </section>
  );
}