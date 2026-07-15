"use client";

import { ChevronRight } from "lucide-react";

type Props={

title:string;

description:string;

};

export default function CommandItem({

title,

description,

}:Props){

return(

<button

className="
flex
w-full
items-center
justify-between
rounded-xl
px-5
py-4
transition
hover:bg-slate-50
"

>

<div>

<div

className="font-semibold"

>

{title}

</div>

<div

className="
text-sm
text-slate-500
"

>

{description}

</div>

</div>

<ChevronRight/>

</button>

);

}