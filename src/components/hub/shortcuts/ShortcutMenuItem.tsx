"use client";

type Props = {

icon: React.ReactNode;

label: string;

danger?: boolean;

onClick: () => void;

};

export default function ShortcutMenuItem({

icon,

label,

danger,

onClick,

}: Props) {

return (

<button

onClick={onClick}

className={`
flex
w-full
items-center
gap-3
rounded-xl
px-3
py-2.5
text-left
transition

${danger

? "text-red-600 hover:bg-red-50"

: "hover:bg-slate-100"}

`}

>

{icon}

<span>

{label}

</span>

</button>

);

}