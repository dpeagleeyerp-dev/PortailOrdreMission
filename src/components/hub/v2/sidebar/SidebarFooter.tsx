"use client";

import {

UserCircle2,

ChevronUp,

} from "lucide-react";

export default function SidebarFooter(){

return(

<div

className="
border-t
border-white/10
p-5
"

>

<button

className="
flex
w-full
items-center
gap-4
rounded-2xl
bg-white/10
p-4
transition
hover:bg-white/20
"

>

<UserCircle2 size={42}/>

<div className="flex-1 text-left">

<p className="font-bold">

Anthony JALLAGUIER

</p>

<p

className="
text-sm
text-white/70
"

>

Administrateur

</p>

</div>

<ChevronUp/>

</button>

</div>

);

}