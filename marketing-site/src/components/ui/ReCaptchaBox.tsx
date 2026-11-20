"use client";

import { useEffect, useRef, useState, useCallback } from "react";

declare global {
  interface Window {
    grecaptcha?: {
      render: (
        container: HTMLElement | string,
        parameters: {
          sitekey: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
          theme?: "light" | "dark";
          size?: "normal" | "compact";
        }
      ) => number;
      reset: (widgetId?: number) => void;
      getResponse: (widgetId?: number) => string;
      ready: (callback: () => void) => void;
    };
  }
}

interface ReCaptchaBoxProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
}

const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
  "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"; // Official Google test site key for v2 checkbox

export function ReCaptchaBox({ onVerify, onExpire }: ReCaptchaBoxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleVerify = useCallback(
    (token: string) => {
      onVerify(token);
    },
    [onVerify]
  );

  const handleExpire = useCallback(() => {
    if (onExpire) onExpire();
  }, [onExpire]);

  useEffect(() => {
    let isMounted = true;
    const scriptId = "google-recaptcha-script";

    const tryRender = () => {
      if (
        !isMounted ||
        !containerRef.current ||
        widgetIdRef.current !== null ||
        typeof window === "undefined" ||
        !window.grecaptcha ||
        typeof window.grecaptcha.render !== "function"
      ) {
        return false;
      }

      try {
        containerRef.current.innerHTML = "";
        const id = window.grecaptcha.render(containerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token: string) => {
            if (isMounted) handleVerify(token);
          },
          "expired-callback": () => {
            if (isMounted) handleExpire();
          },
          "error-callback": () => {
            if (isMounted) handleExpire();
          },
          theme: "light",
        });
        widgetIdRef.current = id;
        setIsLoaded(true);
        return true;
      } catch (err) {
        console.error("reCAPTCHA render error:", err);
        return false;
      }
    };

    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    if (!tryRender()) {
      const interval = setInterval(() => {
        if (tryRender()) {
          clearInterval(interval);
        }
      }, 150);
      return () => {
        isMounted = false;
        clearInterval(interval);
      };
    }

    return () => {
      isMounted = false;
    };
  }, [handleVerify, handleExpire]);

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D5CCE5] bg-[#F9F7FD] p-3 transition-all min-h-[96px]">
      <div
        ref={containerRef}
        className="overflow-hidden rounded-md min-h-[78px] min-w-[304px] flex items-center justify-center"
      />
      {!isLoaded && (
        <div className="text-xs text-[#8F84A8] py-2 flex items-center gap-2">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#5D3FC2] border-t-transparent" />
          Loading Google reCAPTCHA...
        </div>
      )}
    </div>
  );
}
