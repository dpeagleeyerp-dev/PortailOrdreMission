export default function normalizeUrl(

  url:string,

){

let value=url.trim();

if(

!value.startsWith("http://")

&&

!value.startsWith("https://")

){

value="https://"+value;

}

return value;

}