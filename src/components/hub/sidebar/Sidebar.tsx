"use client";

import SidebarLogo from "./SidebarLogo";
import SidebarGroup from "./SidebarGroup";
import SidebarFooter from "./SidebarFooter";

import {
    Home,
    FileText,
    Car,
    Wallet,
    Boxes,
    Monitor,
    Bot,
} from "lucide-react";

export default function Sidebar(){

return(

<aside

className="
flex
h-screen
w-[270px]
flex-col
border-r
border-[#000091]/10
bg-[#000091]
text-white
"

>

<SidebarLogo/>

<SidebarGroup

title="Applications"

items={[

{
label:"Hub",
icon:<Home size={20}/>,
href:"/hub",
},

{
label:"P.O.M.",
icon:<FileText size={20}/>,
href:"/pom",
},

{
label:"V.E.S.",
icon:<Car size={20}/>,
href:"/ves",
},

{
label:"F.R.A.I.S.E.",
icon:<Wallet size={20}/>,
href:"/fraise",
},

{
label:"G.S.",
icon:<Boxes size={20}/>,
href:"/stocks",
},

{
label:"S.I.T.",
icon:<Monitor size={20}/>,
href:"/sit",
},

{
label:"J.A.R.V.I.S.",
icon:<Bot size={20}/>,
href:"/jarvis",
},

]}

/>

<div className="mt-auto">

<SidebarFooter/>

</div>

</aside>

);

}