"use client";

import { useEffect } from "react";

/**
 * Browser extensions (MetaMask, wallets, etc.) inject scripts into every page
 * and sometimes throw errors that have nothing to do with this site. This
 * swallows those extension-originated errors so they do not surface as app
 * errors. (In production there is no dev error overlay at all; this is belt
 * and suspenders.)
 */
export function ExtensionErrorGuard() {
  useEffect(() => {
    const fromExtension = (text?: string) =>
      !!text &&
      (text.includes("chrome-extension://") ||
        text.includes("moz-extension://") ||
        /metamask/i.test(text));

    const onError = (e: ErrorEvent) => {
      if (fromExtension(e.filename) || fromExtension(e.error?.stack)) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      const r = e.reason as { stack?: string; message?: string } | string;
      const text =
        typeof r === "string" ? r : `${r?.message ?? ""} ${r?.stack ?? ""}`;
      if (fromExtension(text)) {
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    };

    window.addEventListener("error", onError, true);
    window.addEventListener("unhandledrejection", onRejection, true);
    return () => {
      window.removeEventListener("error", onError, true);
      window.removeEventListener("unhandledrejection", onRejection, true);
    };
  }, []);

  return null;
}
