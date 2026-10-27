"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type DemoToastTone = "success" | "error";

export type DemoToastState = {
  message: string;
  tone: DemoToastTone;
};

export function useDemoToast() {
  const [toast, setToast] = useState<DemoToastState | null>(null);
  const timerRef = useRef<number | null>(null);

  const notify = useCallback((message: string, tone: DemoToastTone = "success") => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    setToast({ message, tone });
    timerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { toast, notify };
}
