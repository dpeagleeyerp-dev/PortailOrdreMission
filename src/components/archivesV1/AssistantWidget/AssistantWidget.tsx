import Card from "../../common/Card";

export default function AssistantWidget() {
  return (
    <Card>

      <h2 className="text-2xl font-bold text-[#000091]">

        🤖 Assistant NOMAD

      </h2>

      <p className="mt-4 text-slate-600">

        Bonjour Anthony.

      </p>

      <p className="mt-2 text-slate-500">

        Je suis encore en développement.

      </p>

      <button className="mt-8 w-full rounded-2xl bg-[#000091] py-3 text-white">

        Discuter

      </button>

    </Card>
  );
}