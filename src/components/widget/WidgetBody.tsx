"use client";

type Props = {
  children: React.ReactNode;
};

export default function WidgetBody({
  children,
}: Props) {
  return (
    <div className="p-8">

      {children}

    </div>
  );
}