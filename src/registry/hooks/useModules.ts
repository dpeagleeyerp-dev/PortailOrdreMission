"use client";

import {

useContext,

} from "react";

import ModuleContext from "../ModuleContext";

export default function useModules(){

return useContext(

ModuleContext

);

}