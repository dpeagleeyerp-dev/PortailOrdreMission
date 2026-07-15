"use client";

import {

ExternalLink,

Copy,

Pencil,

Trash2,

} from "lucide-react";

import ShortcutMenuItem from "./ShortcutMenuItem";

import type {

Shortcut,

} from "@/features/shortcuts";

type Props={

shortcut:Shortcut;

x:number;

y:number;

close:()=>void;

};

export default function ShortcutContextMenu({

shortcut,

x,

y,

close,

}:Props){

return(

<div

style={{

top:y,

left:x,

}}

className="
fixed
z-[999]
w-64
rounded-2xl
border
border-slate-200
bg-white
p-2
shadow-2xl
"

>

<ShortcutMenuItem

icon={<ExternalLink size={18}/>}

label="Ouvrir"

onClick={()=>{

window.open(

shortcut.url,

"_blank"

);

close();

}}

/>

<hr className="my-2"/>

<ShortcutMenuItem

icon={<Pencil size={18}/>}

label="Modifier"

onClick={()=>{

console.log("modifier");

close();

}}

/>

<ShortcutMenuItem

icon={<Copy size={18}/>}

label="Dupliquer"

onClick={()=>{

console.log("dupliquer");

close();

}}

/>

<hr className="my-2"/>

<ShortcutMenuItem

danger

icon={<Trash2 size={18}/>}

label="Supprimer"

onClick={()=>{

console.log("supprimer");

close();

}}

/>

</div>

);

}