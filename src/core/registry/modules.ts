import {

FileText,
Car,
Wallet,
Boxes,
Monitor,
Bot,

} from "lucide-react";

import { ModuleDefinition } from "./types";

export const modules:ModuleDefinition[]=[

{

id:"hub",

code:"HUB",

fruit:"Accueil",

name:"Tableau de bord",

description:"Portail principal NOMAD.",

route:"/hub",

icon:Monitor,

color:"#000091",

available:true,

order:0,

roles:[
"ADMIN",
"DIRECTEUR",
"ASSISTANTE",
"AGENT",
],

},

{

id:"pom",

code:"P.O.M.",

fruit:"Pomme",

name:"Portail des Ordres de Mission",

description:"Gestion complète des ordres de mission.",

route:"/pom",

icon:FileText,

color:"#000091",

available:true,

order:1,

roles:[
"ADMIN",
"DIRECTEUR",
"ASSISTANTE",
"AGENT",
],

},

{

id:"ves",

code:"V.E.S.",

fruit:"Véhicule",

name:"Véhicules",

description:"Réservation des véhicules.",

route:"/ves",

icon:Car,

color:"#18753C",

available:false,

order:2,

roles:[
"ADMIN",
"ASSISTANTE",
"AGENT",
],

},

{

id:"fraise",

code:"F.R.A.I.S.E.",

fruit:"Fraise",

name:"Frais Engagés",

description:"Gestion des frais professionnels.",

route:"/fraise",

icon:Wallet,

color:"#E1000F",

available:false,

order:3,

roles:[
"ADMIN",
"ASSISTANTE",
"AGENT",
],

},

{

id:"gs",

code:"G.S.",

fruit:"Grenier",

name:"Gestion des Stocks",

description:"Gestion des stocks et inventaires.",

route:"/stocks",

icon:Boxes,

color:"#7A4DD8",

available:false,

order:4,

roles:[
"ADMIN",
],

},

{

id:"sit",

code:"S.I.T.",

fruit:"Système",

name:"Support Informatique",

description:"Gestion informatique.",

route:"/sit",

icon:Monitor,

color:"#009099",

available:false,

order:5,

roles:[
"ADMIN",
],

},

{

id:"jarvis",

code:"J.A.R.V.I.S.",

fruit:"Assistant",

name:"Assistant IA",

description:"Assistant intelligent NOMAD.",

route:"/jarvis",

icon:Bot,

color:"#6A40FF",

available:false,

order:6,

roles:[
"ADMIN",
"DIRECTEUR",
"ASSISTANTE",
"AGENT",
],

},

];