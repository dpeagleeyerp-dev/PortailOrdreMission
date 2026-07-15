"use client";

import Sidebar from "../sidebar";
import MainContent from "./MainContent";

type Props = {
  children: React.ReactNode;
};

export default function MainLayout({
  children,
}: Props) {
  return (
    <div
      className="
      flex
      min-h-screen
      bg-[#F5F7FB]
      "
    >

      <Sidebar />

      <MainContent>

        {children}

      </MainContent>

    </div>
  );
}