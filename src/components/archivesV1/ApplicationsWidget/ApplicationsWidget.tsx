import { modulesRegistry } from "@/core/registry";

import ApplicationCard from "./ApplicationCard";

export default function ApplicationsWidget() {
  return (
    <section>

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-[#000091]">
            Applications
          </h2>

          <p className="text-slate-500">
            Vos outils métiers
          </p>

        </div>

      </div>

      <div className="grid gap-6 lg:grid-cols-3 xl:grid-cols-4">

        {modulesRegistry.map((module) => (

          <ApplicationCard
            key={module.id}
            module={module}
          />

        ))}

      </div>

    </section>
  );
}