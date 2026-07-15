"use client";

import SidebarItem from "./SidebarItem";

type Item={

label:string;

href:string;

icon:React.ReactNode;

};

type Props={

title:string;

items:Item[];

};

export default function SidebarGroup({

title,

items,

}:Props){

return(

<div className="mt-8">

<p

className="
mb-4
px-8
text-xs
font-semibold
uppercase
tracking-[0.3em]
text-white/40
"

>

{title}

</p>

<div className="space-y-2 px-4">

{

items.map((item)=>(

<SidebarItem

key={item.href}

{...item}

/>

))

}

</div>

</div>

);

}