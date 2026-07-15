"use client";

import { useMemo } from "react";

import {

useForm,

} from "react-hook-form";

import {

z,

} from "zod";

import {

zodResolver,

} from "@hookform/resolvers/zod";

import getFavicon from "@/features/shortcuts/utils/getFavicon";

const schema=z.object({

title:z.string().min(2),

url:z.string().url(),

});

type Form=z.infer<typeof schema>;

type Props={

close:()=>void;

};

export default function ShortcutForm({

close,

}:Props){

const{

register,

watch,

handleSubmit,

formState:{errors},

}=useForm<Form>({

resolver:zodResolver(schema),

defaultValues:{

title:"",

url:"https://",

},

});

const url=watch("url");

const favicon=useMemo(()=>{

try{

return getFavicon(url);

}

catch{

return "";

}

},[url]);

function onSubmit(

data:Form,

){

console.log(data);

close();

}

return(

<form

onSubmit={handleSubmit(onSubmit)}

className="space-y-5"

>

<div>

<label>

Nom

</label>

<input

{...register("title")}

className="mt-2 w-full rounded-xl border p-3"

/>

</div>

<div>

<label>

URL

</label>

<input

{...register("url")}

className="mt-2 w-full rounded-xl border p-3"

/>

</div>

{

favicon&&(

<div

className="
flex
items-center
gap-3
rounded-xl
bg-slate-50
p-3
"

>

<img

src={favicon}

className="h-8 w-8"

/>

<div>

Prévisualisation

</div>

</div>

)

}

<div

className="
flex
justify-end
gap-3
pt-4
"

>

<button

type="button"

onClick={close}

className="rounded-xl border px-5 py-2"

>

Annuler

</button>

<button

className="
rounded-xl
bg-[#000091]
px-5
py-2
text-white
"

>

Ajouter

</button>

</div>

</form>

);

}