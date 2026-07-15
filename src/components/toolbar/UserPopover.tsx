"use client";

import * as Popover from "@radix-ui/react-popover";

import {

User,

Settings,

LogOut,

Briefcase,

} from "lucide-react";

import { signOut } from "next-auth/react";

import useCurrentUser from "@/hooks/useCurrentUser";

import UserMenuItem from "./UserMenuItem";

export default function UserPopover(){

const { user } = useCurrentUser();

return(

<Popover.Portal>

<Popover.Content

sideOffset={12}

align="end"

className="
z-50
w-80
rounded-[28px]
border
border-slate-200
bg-white
p-5
shadow-xl
"

>

<div className="mb-5">

<p

className="
text-xl
font-bold
"

>

{user?.firstname} {user?.lastname}

</p>

<p

className="mt-1 text-slate-500"

>

{user?.fonction ?? "Utilisateur"}

</p>

<p

className="
mt-3
inline-flex
rounded-full
bg-[#000091]/10
px-3
py-1
text-sm
font-medium
text-[#000091]
"

>

{user?.role}

</p>

</div>

<div className="space-y-1">

<UserMenuItem

icon={User}

label="Mon profil"

href="/profil"

/>

<UserMenuItem

icon={Settings}

label="Préférences"

/>

<UserMenuItem

icon={Briefcase}

label="Mes informations"

/>

<UserMenuItem

icon={LogOut}

label="Déconnexion"

onClick={()=>signOut({

callbackUrl:"/connexion",

})}

/>

</div>

</Popover.Content>

</Popover.Portal>

);

}