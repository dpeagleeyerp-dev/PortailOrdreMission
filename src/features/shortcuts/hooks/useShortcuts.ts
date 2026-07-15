"use client";

import {

useEffect,

useState,

} from "react";

import {

Shortcut,

} from "../types";

import {

getShortcuts,

} from "../services/shortcut.service";

export default function useShortcuts(){

const[

shortcuts,

setShortcuts,

]=useState<Shortcut[]>([]);

const[

loading,

setLoading,

]=useState(true);

useEffect(()=>{

async function load(){

const data=await getShortcuts();

setShortcuts(data);

setLoading(false);

}

load();

},[]);

return{

shortcuts,

loading,

setShortcuts,

};

}