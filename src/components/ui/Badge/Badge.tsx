"use client";

type Props={

children:React.ReactNode;

color?:
|"blue"
|"green"
|"orange"
|"red";

};

export default function Badge({

children,

color="blue",

}:Props){

const colors={

blue:
"bg-[#000091]/10 text-[#000091]",

green:
"bg-green-100 text-green-700",

orange:
"bg-orange-100 text-orange-700",

red:
"bg-red-100 text-red-700",

};

return(

<span

className={`
inline-flex
rounded-full
px-3
py-1
text-xs
font-semibold
${colors[color]}
`}

>

{children}

</span>

);

}