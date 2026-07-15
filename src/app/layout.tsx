import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AuthProvider from "@/components/providers/AuthProvider";
import { Toaster } from "sonner";
import "./globals.css";

import ModuleProvider from "@/registry/ModuleProvider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOMAD",
  description: "Navigateur des Outils Métiers Administratifs",
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({
  children,
}: Readonly<Props>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Toaster richColors position="top-right" />
        <AuthProvider>

  <ModuleProvider>

    {children}

  </ModuleProvider>

</AuthProvider>
      </body>
    </html>
  );
}