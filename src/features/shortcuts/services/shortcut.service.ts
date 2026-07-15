import {

Shortcut,

ShortcutType,

} from "../types";

export async function getShortcuts()

:Promise<Shortcut[]>{

return[

{

id:"1",

title:"Wikipedia",

url:"https://fr.wikipedia.org",

icon:"https://fr.wikipedia.org/favicon.ico",

order:1,

type:ShortcutType.EXTERNAL,

isPinned:true,

},

{

id:"2",

title:"OpenAI",

url:"https://chat.openai.com",

icon:"https://chat.openai.com/favicon.ico",

order:2,

type:ShortcutType.EXTERNAL,

isPinned:true,

},

{

id:"3",

title:"GitHub",

url:"https://github.com",

icon:"https://github.com/favicon.ico",

order:3,

type:ShortcutType.EXTERNAL,

isPinned:true,

},

];

}