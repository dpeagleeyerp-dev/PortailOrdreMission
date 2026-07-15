import Link from "next/link";

type Props = {
  module: {
    id: string;
    code: string;
    name: string;
    description: string;
    route: string;
    enabled: boolean;
    comingSoon: boolean;
    color: string;
    icon: React.ElementType;
  };
};

export default function ApplicationCard({
  module,
}: Props) {
  const Icon = module.icon;

  return (
    <div
className="rounded-[28px] bg-white p-5 transition-all duration-300"
style={{
boxShadow:
"0 6px 18px rgba(15,23,42,.06)"
}}
>
      <div
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: `${module.color}15`,
        }}
      >
        <Icon
          size={28}
          style={{
            color: module.color,
          }}
        />
      </div>

      <h3 className="text-lg font-bold text-[#000091]">
        {module.code}
      </h3>

      <p className="mt-1 text-sm font-medium text-slate-700">
        {module.name}
      </p>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {module.description}
      </p>

      <div className="mt-6">
        {module.enabled ? (
          <Link
            href={module.route}
            className="inline-flex items-center rounded-xl bg-[#000091] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#1212b3]"
          >
            Ouvrir →
          </Link>
        ) : (
          <span className="inline-flex rounded-xl bg-slate-100 px-4 py-2 text-sm font-medium text-slate-500">
            Bientôt disponible
          </span>
        )}
      </div>
    </div>
  );
}