export default function getFavicon(

url:string,

){

const domain=new URL(url);

return `${domain.origin}/favicon.ico`;

}