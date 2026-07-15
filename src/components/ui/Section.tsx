"use client";

type Props = {

    title:string;

    subtitle?:string;

    children:React.ReactNode;

    action?:React.ReactNode;

};

export default function Section({

title,

subtitle,

children,

action,

}:Props){

return(

<section className="mt-12">

<div

className="
mb-8
flex
items-end
justify-between
"

>

<div>

<h2

className="
text-4xl
font-black
text-[#000091]
"

>

{title}

</h2>

{

subtitle&&(

<p

className="
mt-2
text-slate-500
"

>

{subtitle}

</p>

)

}

</div>

{action}

</div>

{children}

</section>

);

}