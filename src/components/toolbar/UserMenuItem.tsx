"use client";

import Link from "next/link";

type Props = {

  icon: React.ElementType;

  label: string;

  href?: string;

  onClick?: ()=>void;

};

export default function UserMenuItem({

  icon:Icon,

  label,

  href,

  onClick,

}:Props){

const content=(

<div

className="
flex
items-center
gap-3
rounded-xl
px-4
py-3
transition
hover:bg-slate-100
"

>

<Icon size={18}/>

<span>{label}</span>

</div>

);

if(href){

return(

<Link href={href}>

{content}

</Link>

);

}

return(

<button

onClick={onClick}

className="w-full text-left"

>

{content}

</button>

);

}