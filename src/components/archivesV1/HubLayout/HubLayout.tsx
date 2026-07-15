type Props = {
  children: React.ReactNode;
};

export default function HubLayout({
  children,
}: Props) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-8 py-10">
      {children}
    </main>
  );
}