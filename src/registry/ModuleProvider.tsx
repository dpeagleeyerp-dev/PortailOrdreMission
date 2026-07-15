"use client";

import {

ReactNode,

} from "react";

import ModuleContext from "./ModuleContext";

import {

MODULES,

} from "./modules";

type Props={

children:ReactNode;

};

export default function ModuleProvider({

children,

}:Props){

return(

<ModuleContext.Provider

value={{

modules:MODULES,

}}

>

{children}

</ModuleContext.Provider>

);

}