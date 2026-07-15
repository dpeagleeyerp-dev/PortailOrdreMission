"use client";

type Props = {

    eyebrow?:string;

    title:string;

    subtitle?:string;

};

export default function PageTitle({

eyebrow,

title,

subtitle,

}:Props){

return(

<div>

{

eyebrow&&(

<p

className="
mb-2
text-sm
font-bold
uppercase
tracking-[0.35em]
text-[#000091]
"

>

{eyebrow}

</p>

)

}

<h1

className="
text-5xl
font-black
tracking-tight
text-[#000091]
"

>

{title}

</h1>

{

subtitle&&(

<p

className="
mt-4
max-w-3xl
text-lg
leading-8
text-slate-500
"

>

{subtitle}

</p>

)

}

</div>

);

}