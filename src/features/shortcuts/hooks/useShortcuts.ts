"use client";

import { useCallback, useEffect, useState } from "react";

import type { Shortcut } from "../types";

import {
  getShortcuts,
} from "../services/shortcut.service";

export default function useShortcuts() {
  const [shortcuts, setShortcuts] = useState<Shortcut[]>([]);
  const [loading, setLoading] = useState(true);

  const loadShortcuts = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getShortcuts();

      setShortcuts(
        [...data].sort(
          (a, b) => a.order - b.order
        )
      );
    } catch (error) {
      console.error(
        "Erreur lors du chargement des shortcuts :",
        error
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadShortcuts();
  }, [loadShortcuts]);

  return {
    shortcuts,
    loading,
    setShortcuts,
    reload: loadShortcuts,
  };
}