"use client";

type Props = {
  children: React.ReactNode;
};

export default function WidgetFooter({
  children,
}: Props) {
  return (
    <div
      className="
      mt-6
      border-t
      border-slate-100
      pt-5
      "
    >
      {children}
    </div>
  );
}