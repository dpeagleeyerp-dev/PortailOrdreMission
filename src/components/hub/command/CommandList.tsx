"use client";

import CommandItem from "./CommandItem";

export default function CommandList(){

return(

<div

className="
max-h-[500px]
overflow-y-auto
p-3
"

>

<CommandItem

title="P.O.M."

description="Portail des Ordres de Mission"

/>

<CommandItem

title="V.E.S."

description="Réservation des véhicules"

/>

<CommandItem

title="F.R.A.I.S.E."

description="Gestion des frais"

/>

<CommandItem

title="J.A.R.V.I.S."

description="Assistant IA"

/>

</div>

);

}