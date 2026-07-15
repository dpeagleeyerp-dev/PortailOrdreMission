"use client";

import * as Dialog from "@radix-ui/react-dialog";

import { X } from "lucide-react";

import ShortcutForm from "./ShortcutForm";

type Props={

open:boolean;

onOpenChange:(open:boolean)=>void;

};

export default function ShortcutDialog({

open,

onOpenChange,

}:Props){

return(

<Dialog.Root

open={open}

onOpenChange={onOpenChange}

>

<Dialog.Portal>

<Dialog.Overlay

className="fixed inset-0 bg-black/40 backdrop-blur-sm"

/>

<Dialog.Content

className="
fixed
left-1/2
top-1/2
w-[420px]
-max-w-full
-translate-x-1/2
-translate-y-1/2
rounded-3xl
bg-white
p-8
shadow-2xl
"

>

<div

className="
mb-6
flex
items-center
justify-between
"

>

<h2

className="
text-2xl
font-bold
text-[#000091]
"

>

Nouveau raccourci

</h2>

<button

onClick={()=>onOpenChange(false)}

>

<X/>

</button>

</div>

<ShortcutForm

close={()=>onOpenChange(false)}

/>

</Dialog.Content>

</Dialog.Portal>

</Dialog.Root>

);

}