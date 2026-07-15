import Card from "../../common/Card";

export default function FavoritesWidget() {
  return (
    <Card>

      <h2 className="text-2xl font-bold">
        Favoris
      </h2>

      <div className="mt-6 space-y-3">

        <button className="w-full rounded-xl bg-slate-100 p-4 text-left hover:bg-slate-200">

          📧 Webmail

        </button>

        <button className="w-full rounded-xl bg-slate-100 p-4 text-left hover:bg-slate-200">

          📁 Chorus

        </button>

      </div>

    </Card>
  );
}