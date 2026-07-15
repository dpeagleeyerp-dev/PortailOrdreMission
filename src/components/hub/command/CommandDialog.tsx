"use client";

import * as Dialog from "@radix-ui/react-dialog";

import CommandInput from "./CommandInput";

import CommandList from "./CommandList";

type Props={

open:boolean;

onOpenChange:(open:boolean)=>void;

};

export default function CommandDialog({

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
top-24
z-[999]
w-[700px]
-max-w-full
-translate-x-1/2
overflow-hidden
rounded-3xl
bg-white
shadow-2xl
"

>

<CommandInput/>

<CommandList/>

</Dialog.Content>

</Dialog.Portal>

</Dialog.Root>

);

}