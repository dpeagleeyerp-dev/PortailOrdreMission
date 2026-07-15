import { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  value: string | number;
  subtitle: string;
  color: string;
  icon: LucideIcon;
};

export default function DashboardCard({
  title,
  value,
  subtitle,
  color,
  icon: Icon,
}: Props) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-4xl font-bold text-[#000091]">

            {value}

          </h2>

          <p className="mt-2 font-semibold">

            {title}

          </p>

          <p className="mt-1 text-slate-500">

            {subtitle}

          </p>

        </div>

        <div
          className="flex h-16 w-16 items-center justify-center rounded-full"
          style={{
            backgroundColor: `${color}15`,
          }}
        >

          <Icon
            size={30}
            style={{
              color,
            }}
          />

        </div>

      </div>

    </div>
  );
}