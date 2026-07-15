"use client";

type Props = {
  children: React.ReactNode;
};

export default function MainContent({
  children,
}: Props) {
  return (
    <main
      className="
      flex-1
      overflow-y-auto
      px-10
      py-8
      "
    >

      <div
        className="
        mx-auto
        max-w-[1700px]
        space-y-8
        "
      >

        {children}

      </div>

    </main>
  );
}