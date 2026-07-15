import { Search } from "lucide-react";

export default function GlobalSearch() {
  return (
    <div className="mx-auto max-w-3xl">

      <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">

        <Search
          size={22}
          className="text-slate-400"
        />

        <input
          type="text"
          placeholder="Rechercher une application, un document ou poser une question..."
          className="ml-4 w-full bg-transparent text-lg outline-none placeholder:text-slate-400"
        />

      </div>

    </div>
  );
}