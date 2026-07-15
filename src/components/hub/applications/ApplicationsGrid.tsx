"use client";

import { modules } from "@/core/registry";

import ApplicationCard from "./ApplicationCard";

export default function ApplicationsGrid(){

return(

<div

className="
grid
gap-6
md:grid-cols-2
xl:grid-cols-3
"

>

{

modules

.filter(module=>module.id!=="hub")

.sort((a,b)=>a.order-b.order)

.map(module=>(

<ApplicationCard

key={module.id}

module={module}

/>

))

}

</div>

);

}