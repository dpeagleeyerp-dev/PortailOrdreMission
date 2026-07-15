import Card from "../../common/Card";

export default function WelcomeWidget() {
  return (
    <Card>

      <h2 className="text-3xl font-bold text-[#000091]">
        Bonjour Anthony 👋
      </h2>

      <p className="mt-2 text-slate-600">
        Responsable Technique
      </p>

      <div className="mt-8 space-y-4">

        <div className="flex justify-between">

          <span className="text-slate-500">
            Date
          </span>

          <span className="font-semibold">
            {new Date().toLocaleDateString("fr-FR")}
          </span>

        </div>

        <div className="flex justify-between">

          <span className="text-slate-500">
            Plateforme
          </span>

          <span className="font-semibold text-[#000091]">
            N.O.M.A.D.
          </span>

        </div>

      </div>

    </Card>
  );
}