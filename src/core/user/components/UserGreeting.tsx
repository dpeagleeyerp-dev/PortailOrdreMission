"use client";

import { useCurrentUser } from "@/core/user";

export default function UserGreeting() {
  const { user } = useCurrentUser();

  const hour = new Date().getHours();

  let greeting = "Bonjour";
  let subtitle = "Prêt à commencer votre journée ?";

  if (hour >= 18) {
    greeting = "Bonsoir";
    subtitle = "Bonne fin de journée !";
  } else if (hour >= 12) {
    greeting = "Bon après-midi";
    subtitle = "J'espère que votre journée se déroule bien.";
  }

  return (
    <>
      <h1
        className="
        mt-4
        text-6xl
        font-black
        tracking-tight
        text-[#000091]
        "
      >
        {greeting} {user?.firstname},
      </h1>

      <p
        className="
        mt-6
        text-lg
        leading-8
        text-slate-500
        "
      >
        {subtitle}
      </p>
    </>
  );
}