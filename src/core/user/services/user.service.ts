export async function updateProfile(values: unknown) {

  const response = await fetch(
    "/api/user/profile",
    {
      method: "PATCH",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(values),
    }
  );

  if (!response.ok) {

    throw new Error(
      "Impossible de sauvegarder le profil."
    );

  }

  return response.json();

}