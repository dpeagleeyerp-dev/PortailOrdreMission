"use client";

import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {

    variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "danger";

};

export default function Button({

    children,

    variant="primary",

    className="",

    ...props

}:Props){

const variants={

primary:
`
bg-[#000091]
text-white
hover:bg-[#1212FF]
`,

secondary:
`
bg-white
border
border-slate-200
hover:border-[#000091]
`,

ghost:
`
bg-transparent
hover:bg-slate-100
`,

danger:
`
bg-[#E1000F]
text-white
hover:bg-red-700
`

};

return(

<button

className={`
inline-flex
items-center
justify-center
gap-2
rounded-2xl
px-6
py-3
font-semibold
transition-all
duration-300
hover:scale-[1.02]
active:scale-95
${variants[variant]}
${className}
`}

{...props}

>

{children}

</button>

);

}