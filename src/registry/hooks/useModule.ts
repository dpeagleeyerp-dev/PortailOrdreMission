"use client";

import useModules from "./useModules";

export default function useModule(

id:string,

){

const{

modules,

}=useModules();

return modules.find(

module=>module.id===id

);

}