"use client";

import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCurrentUser } from "@/core/user";
import { updateProfile } from "@/core/user/services/user.service";

import { ProfileProvider } from "./ProfileContext";

import ProfileHeader from "./ProfileHeader";
import ProfileInformations from "./ProfileInformations";
import ProfileProfessional from "./ProfileProfessional";
import ProfileTravel from "./ProfileTravel";
import ProfileSecurity from "./ProfileSecurity";
import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { user } = useCurrentUser();

  const methods = useForm({
    values: user ?? {},
  });

  const { update } = useSession();

  async function onSubmit(data: any) {
    try {
      await updateProfile(data);

      await update();

      toast.success("Profil mis à jour avec succès.");
    } catch (error) {
      console.error(error);

      toast.error("Impossible de mettre à jour le profil.");
    }
  }

  return (
    <ProfileProvider>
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
    </ProfileProvider>
  );
}