"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

import { useCurrentUser } from "@/core/user";
import { updateProfile } from "@/core/user/services/user.service";

import {
  ProfileProvider,
  useProfile,
} from "./ProfileContext";

import ProfileHeader from "./ProfileHeader";
import ProfileInformations from "./ProfileInformations";
import ProfileProfessional from "./ProfileProfessional";
import ProfileTravel from "./ProfileTravel";
import ProfileSecurity from "./ProfileSecurity";

function ProfileForm() {
  const { user } = useCurrentUser();
  const { update } = useSession();

  const { setEditing } = useProfile();

  const methods = useForm({
    defaultValues: user ?? {},
  });

  useEffect(() => {
    if (user) {
      methods.reset(user);
    }
  }, [user, methods]);

  async function onSubmit(data: any) {
    try {
      await updateProfile(data);

      await update();

      methods.reset(data);

      setEditing(false);

      toast.success("Profil mis à jour avec succès.");
    } catch (error) {
      console.error(error);

      toast.error("Impossible de mettre à jour le profil.");
    }
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <ProfileHeader />

        <ProfileInformations />

        <ProfileProfessional />

        <ProfileTravel />

        <ProfileSecurity />
      </form>
    </FormProvider>
  );
}

export default function ProfilePage() {
  return (
    <ProfileProvider>
      <ProfileForm />
    </ProfileProvider>
  );
}