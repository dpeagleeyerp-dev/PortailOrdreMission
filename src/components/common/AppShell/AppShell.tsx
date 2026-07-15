type Props = {
  children: React.ReactNode;
};

export default function AppShell({
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-slate-100">
      {children}
    </div>
  );
}