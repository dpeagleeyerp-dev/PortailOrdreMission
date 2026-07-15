"use client";

import { Search } from "lucide-react";

export default function CommandInput(){

return(

<div

className="
flex
items-center
gap-4
border-b
px-6
py-5
"

>

<Search/>

<input

placeholder="Rechercher une application..."

className="
flex-1
outline-none
text-lg
"

/>

</div>

);

}