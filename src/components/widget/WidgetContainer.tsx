"use client";

type Props={

children:React.ReactNode;

className?:string;

};

export default function WidgetContainer({

children,

className="",

}:Props){

return(

<div

className={`
col-span-6
${className}
`}

>

{children}

</div>

);

}