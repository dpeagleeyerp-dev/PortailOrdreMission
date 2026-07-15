type Props = {
  title: string;
  subtitle?: string;
};

export default function WidgetHeader({
  title,
  subtitle,
}: Props) {
  return (
    <header className="mb-5">

      <h2 className="text-xl font-bold text-slate-800">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-1 text-sm text-slate-500">
          {subtitle}
        </p>
      )}

    </header>
  );
}