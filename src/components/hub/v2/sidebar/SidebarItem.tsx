"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

type Props={

label:string;

href:string;

icon:React.ReactNode;

};

export default function SidebarItem({

label,

href,

icon,

}:Props){

const pathname=usePathname();

const active=pathname===href;

return(

<Link

href={href}

className={`
group
flex
items-center
gap-4
rounded-2xl
px-5
py-4
transition-all
duration-300

${

active

?

"bg-[#2F5BFF] shadow-lg"

:

"hover:bg-white/10"

}

`}

>

{icon}

<span

className="
font-medium
"

>

{label}

</span>

</Link>

);

}