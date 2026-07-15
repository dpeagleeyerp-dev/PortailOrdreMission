import { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  color: string;
};

export default function HeroCard({
  title,
  subtitle,
  icon: Icon,
  color,
}: Props) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div
        className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: `${color}15`,
        }}
      >
        <Icon
          size={28}
          style={{
            color,
          }}
        />
      </div>

      <h3 className="text-lg font-bold text-[#000091]">
        {title}
      </h3>

      <p className="mt-2 text-slate-500">
        {subtitle}
      </p>

    </div>
  );
}