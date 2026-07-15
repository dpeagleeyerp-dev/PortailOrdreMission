type Props = {
  children: React.ReactNode;
};

export default function Widget({
  children,
}: Props) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      {children}
    </section>
  );
}