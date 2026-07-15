import type { Shortcut } from "../types";

export async function getShortcuts(): Promise<Shortcut[]> {
  const response = await fetch("/api/shortcuts", {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Impossible de récupérer les shortcuts.");
  }

  return (await response.json()) as Shortcut[];
}

export async function createShortcut(
  shortcut: Omit<Shortcut, "id">
): Promise<Shortcut> {
  const response = await fetch("/api/shortcuts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(shortcut),
  });

  if (!response.ok) {
    throw new Error("Impossible de créer le shortcut.");
  }

  return (await response.json()) as Shortcut;
}

export async function updateShortcut(
  id: string,
  values: Partial<Shortcut>
): Promise<Shortcut> {
  const response = await fetch(`/api/shortcuts/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error("Impossible de modifier le shortcut.");
  }

  return (await response.json()) as Shortcut;
}

export async function deleteShortcut(
  id: string
): Promise<void> {
  const response = await fetch(`/api/shortcuts/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Impossible de supprimer le shortcut.");
  }
}