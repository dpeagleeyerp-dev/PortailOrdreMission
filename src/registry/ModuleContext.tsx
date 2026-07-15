"use client";

import {
  createContext,
} from "react";

import type {
  ModuleDefinition,
} from "@/types/module";

export interface ModuleContextType {

  modules: ModuleDefinition[];

}

const ModuleContext=createContext<ModuleContextType>({

modules:[],

});

export default ModuleContext;