"use client";

import { useFormContext } from "react-hook-form";
import { useProfile } from "./ProfileContext";

type Props = {
  name: string;
  label: string;
};

export default function ProfileInput({
  name,
  label,
}: Props) {

  const {
    register,
    watch,
  } = useFormContext();

  const { editing } = useProfile();

  const value = watch(name);

  return (

    <div>

      <label
        className="
        mb-2
        block
        text-sm
        font-semibold
        text-slate-500
        "
      >
        {label}
      </label>

      {editing ? (

        <input
          {...register(name)}
          className="
          w-full
          rounded-xl
          border
          border-slate-200
          bg-white
          px-4
          py-3
          outline-none
          transition
          focus:border-[#000091]
          focus:ring-2
          focus:ring-[#000091]/20
          "
        />

      ) : (

        <div
          className="
          min-h-[50px]
          rounded-xl
          bg-slate-50
          px-4
          py-3
          text-slate-700
        "
        >
          {value || "-"}
        </div>

      )}

    </div>

  );

}