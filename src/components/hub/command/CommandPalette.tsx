"use client";

import { useEffect } from "react";

import CommandDialog from "./CommandDialog";

type Props = {
  open: boolean;
  onOpenChange: (value: boolean) => void;
};

export default function CommandPalette({
  open,
  onOpenChange,
}: Props) {
  useEffect(() => {
    function listener(event: KeyboardEvent) {
      if (event.ctrlKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(true);
      }
    }

    window.addEventListener("keydown", listener);

    return () => {
      window.removeEventListener("keydown", listener);
    };
  }, [onOpenChange]);

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
    />
  );
}