"use client";

import {

Sparkles,

ArrowRight,

} from "lucide-react";

import Widget from "@/components/widget";

import { colors } from "@/themes/colors";

export default function AssistantWidget(){

return(

<Widget

title="J.A.R.V.I.S."

subtitle="Votre assistant IA"

accent="#6A40FF"

>

<div className="space-y-6">

<div

className="
rounded-3xl
bg-[#6A40FF]/10
p-6
"

>

<p className="font-semibold">

Bonjour Anthony 👋

</p>

<p className="mt-3 text-slate-500">

Je peux vous aider à créer un ordre de mission,
retrouver un dossier, préparer une réponse ou répondre à vos questions.

</p>

</div>

<button

className="
flex
w-full
items-center
justify-center
gap-3
rounded-2xl
bg-[#000091]
px-6
py-4
font-semibold
text-white
transition
hover:bg-[#1212FF]
"

>

<Sparkles size={20}/>

Discuter avec J.A.R.V.I.S.

<ArrowRight size={18}/>

</button>

</div>

</Widget>

);

}