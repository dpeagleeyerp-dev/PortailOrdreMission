export default function initials(
  firstname?: string,
  lastname?: string
) {

  return `${firstname?.[0] ?? ""}${lastname?.[0] ?? ""}`.toUpperCase();

}