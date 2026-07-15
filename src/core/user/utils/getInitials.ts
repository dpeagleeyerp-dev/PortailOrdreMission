export default function getInitials(
  firstname?: string,
  lastname?: string
) {
  return `${firstname?.[0] ?? ""}${lastname?.[0] ?? ""}`.toUpperCase();
}