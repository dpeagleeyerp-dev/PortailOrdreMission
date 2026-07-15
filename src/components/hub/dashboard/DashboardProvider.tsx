"use client";

type Props = {
  children: React.ReactNode;
};

export default function DashboardProvider({
  children,
}: Props) {
  return <>{children}</>;
}