"use client";

import Link from "next/link";

import {

ArrowRight,

Clock3,

} from "lucide-react";

import {

Badge,

} from "@/components/ui";

import {

ModuleDefinition,

} from "@/core/registry";

type Props={

module:ModuleDefinition;

};

export default function ApplicationCard({

module,

}:Props){

const Icon=module.icon;

return(

<Link

href={module.route}

className="
group
relative
overflow-hidden
rounded-[30px]
border
border-slate-200
bg-white
p-8
shadow-sm
transition-all
duration-300
hover:-translate-y-2
hover:shadow-xl
"

>

<div

className="
absolute
right-0
top-0
h-40
w-40
rounded-full
opacity-10
blur-3xl
transition
duration-500
group-hover:scale-150
"

style={{

background:module.color,

}}

/>

<div

className="
relative
z-10
"

>

<div

className="
mb-6
flex
h-16
w-16
items-center
justify-center
rounded-3xl
"

style={{

backgroundColor:`${module.color}15`

}}

>

<Icon

size={34}

style={{

color:module.color

}}

/>

</div>

<h2

className="
text-3xl
font-black
text-[#000091]
"

>

{module.code}

</h2>

<h3

className="
mt-2
font-semibold
text-slate-800
"

>

{module.name}

</h3>

<p

className="
mt-4
leading-7
text-slate-500
"

>

{module.description}

</p>

<div

className="
mt-8
flex
items-center
justify-between
"

>

{

module.available?

<Badge color="green">

Disponible

</Badge>

:

<Badge color="orange">

Bientôt disponible

</Badge>

}

<ArrowRight

size={20}

className="
transition
duration-300
group-hover:translate-x-2
"

/>

</div>

</div>

</Link>

);

}