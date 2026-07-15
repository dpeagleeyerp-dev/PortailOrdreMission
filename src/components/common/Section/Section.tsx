type Props = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function Section({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <section className="space-y-5">

      <div>

        <h2 className="text-2xl font-bold text-[#000091]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-slate-500">
            {subtitle}
          </p>
        )}

      </div>

      {children}

    </section>
  );
}