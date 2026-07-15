export default function formatRole(
  role?: string
) {
  switch (role) {
    case "ADMIN":
      return "Administrateur";

    case "DIRECTEUR":
      return "Directeur";

    case "ASSISTANTE":
      return "Assistante";

    case "AGENT":
      return "Agent";

    default:
      return "Utilisateur";
  }
}