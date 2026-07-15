export default function RecentActivity() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">

      <h2 className="mb-8 text-3xl font-bold text-[#000091]">

        Activité récente

      </h2>

      <div className="space-y-6">

        <Activity
          color="#3B82F6"
          text="Ordre de mission validé."
        />

        <Activity
          color="#22C55E"
          text="Réservation véhicule confirmée."
        />

        <Activity
          color="#A855F7"
          text="Frais en attente."
        />

        <Activity
          color="#F97316"
          text="Nouvelle demande créée."
        />

      </div>

    </div>
  );
}

function Activity({
  color,
  text,
}: {
  color: string;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4">

      <div
        className="h-3 w-3 rounded-full"
        style={{
          backgroundColor: color,
        }}
      />

      <p>{text}</p>

    </div>
  );
}