import { Role } from "./roles";

export function hasRole(
  userRole: Role,
  roles: Role[]
) {
  return roles.includes(userRole);
}