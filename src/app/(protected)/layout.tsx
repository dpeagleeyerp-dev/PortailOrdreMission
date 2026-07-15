import MainLayout from "@/components/layout/MainLayout";

type Props = {
  children: React.ReactNode;
};

export default function ProtectedLayout({
  children,
}: Props) {
  return (
    <MainLayout>

      {children}

    </MainLayout>
  );
}