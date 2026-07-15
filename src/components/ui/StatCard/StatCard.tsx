"use client";

type Props={

title:string;

value:number|string;

subtitle:string;

icon:React.ReactNode;

color:string;

};

export default function StatCard({

title,

value,

subtitle,

icon,

color,

}:Props){

return(

<div

className="
rounded-[28px]
border
border-slate-200
bg-white
p-7
shadow-sm
transition
duration-300
hover:-translate-y-1
hover:shadow-lg
"

>

<div

className="
flex
items-center
justify-between
"

>

<div>

<p

className="
text-sm
font-semibold
uppercase
tracking-wider
text-slate-500
"

>

{title}

</p>

<h2

className="
mt-2
text-5xl
font-black
text-[#000091]
"

>

{value}

</h2>

<p

className="
mt-2
text-slate-500
"

>

{subtitle}

</p>

</div>

<div

className="
flex
h-16
w-16
items-center
justify-center
rounded-3xl
"

style={{

backgroundColor:`${color}15`

}}

>

<div

style={{

color

}}

>

{icon}

</div>

</div>

</div>

</div>

);

}