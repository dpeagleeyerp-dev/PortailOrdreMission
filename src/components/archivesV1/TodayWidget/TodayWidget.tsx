import Card from "../../common/Card";

export default function TodayWidget() {
  return (
    <Card>

      <h2 className="text-2xl font-bold">
        Aujourd'hui
      </h2>

      <div className="mt-6 space-y-4">

        <div className="rounded-2xl bg-slate-50 p-4">

          📄 0 OM à valider

        </div>

        <div className="rounded-2xl bg-slate-50 p-4">

          🚗 0 réservation

        </div>

        <div className="rounded-2xl bg-slate-50 p-4">

          🔔 Aucune alerte

        </div>

      </div>

    </Card>
  );
}