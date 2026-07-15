import {
  Plus,
  Car,
  Receipt,
} from "lucide-react";

export default function QuickActions() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">

      <h2 className="mb-8 text-3xl font-bold text-[#000091]">

        Accès rapide

      </h2>

      <div className="space-y-5">

        <Action
          icon={Plus}
          text="Nouvel OM"
        />

        <Action
          icon={Car}
          text="Réserver un véhicule"
        />

        <Action
          icon={Receipt}
          text="Déclarer des frais"
        />

      </div>

    </div>
  );
}

function Action({
  icon: Icon,
  text,
}: any) {
  return (
    <button className="flex w-full items-center gap-4 rounded-2xl bg-slate-50 p-5 transition hover:bg-blue-50">

      <Icon
        size={24}
        className="text-[#000091]"
      />

      {text}

    </button>
  );
}