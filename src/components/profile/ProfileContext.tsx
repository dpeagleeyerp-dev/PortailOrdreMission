"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

type ProfileContextType = {
  editing: boolean;
  setEditing: React.Dispatch<React.SetStateAction<boolean>>;
};

const ProfileContext = createContext<ProfileContextType | null>(null);

export function ProfileProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [editing, setEditing] = useState(false);

  return (
    <ProfileContext.Provider
      value={{
        editing,
        setEditing,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error(
      "useProfile doit être utilisé dans ProfileProvider."
    );
  }

  return context;
}

