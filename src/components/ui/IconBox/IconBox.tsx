"use client";

type Props = {

children:React.ReactNode;

color:string;

size?:"sm"|"md"|"lg";

};

export default function IconBox({

children,

color,

size="md",

}:Props){

const sizes={

sm:"h-10 w-10",

md:"h-14 w-14",

lg:"h-16 w-16",

};

return(

<div

className={`
flex
items-center
justify-center
rounded-2xl
${sizes[size]}
`}

style={{

backgroundColor:`${color}15`,

color,

}}

>

{children}

</div>

);

}