"use client";

import { useRef, useState } from "react";

/* Footer "Accessibility Support" — opens the accessiBe accessibility interface.

   The accessiBe script (~big) is NOT in the page's initial load: it is fetched the first time someone
   asks for it, so the widget never costs anyone who doesn't use it (see PERFORMANCE_AUDIT.md). The
   floating accessiBe icon stays hidden (`hideTrigger`); this footer button is the only entry point, wired
   with accessiBe's custom-trigger attribute (`data-acsb-custom-trigger`). On the first click the script
   loads, the widget initialises, and the click is replayed so the interface opens straight away. */

const ACSB_SRC = "https://acsbapp.com/apps/app/dist/js/app.js";

type AcsbWindow = Window & { acsbJS?: { init: (config: Record<string, unknown>) => void } };

let acsbReady: Promise<void> | null = null;

function loadAcsb(): Promise<void> {
  if (acsbReady) return acsbReady;
  acsbReady = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = ACSB_SRC;
    script.async = true;
    script.onload = () => {
      (window as AcsbWindow).acsbJS?.init({
        statementLink: "",
        footerHtml: "",
        hideMobile: false,
        hideTrigger: true, // our footer button is the trigger
        disableBgProcess: false,
        language: "en",
        position: "right",
        leadColor: "#0B7AFC",
        triggerColor: "#0B7AFC",
        triggerRadius: "50%",
        triggerPositionX: "right",
        triggerPositionY: "bottom",
        triggerIcon: "people",
        triggerSize: "medium",
        triggerOffsetX: 20,
        triggerOffsetY: 20,
        mobile: {
          triggerSize: "small",
          triggerPositionX: "right",
          triggerPositionY: "bottom",
          triggerOffsetX: 10,
          triggerOffsetY: 10,
          triggerRadius: "50%",
        },
      });
      resolve();
    };
    script.onerror = () => {
      acsbReady = null; // let the next click try again
      reject(new Error("accessiBe failed to load"));
    };
    document.body.appendChild(script);
  });
  return acsbReady;
}

export default function AccessibilitySupportButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const onClick = () => {
    // Once the widget is up, its own listener (data-acsb-custom-trigger) handles the click.
    if (state === "ready" || state === "loading") return;
    setState("loading");
    loadAcsb()
      .then(() => {
        setState("ready");
        // replay the click so the interface opens on the very first press
        window.setTimeout(() => ref.current?.click(), 150);
      })
      .catch(() => setState("error"));
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      data-acsb-custom-trigger="true"
      aria-haspopup="dialog"
      aria-busy={state === "loading"}
      className="cursor-pointer font-sans text-[0.75rem] uppercase leading-none tracking-[0.015rem] text-grey-400 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      {state === "error" ? "Accessibility Support unavailable — try again" : "Accessibility Support"}
    </button>
  );
}
