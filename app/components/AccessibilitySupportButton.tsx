"use client";

import { useRef, useState } from "react";

/* Footer "Accessibility Support" — opens the accessiBe accessibility interface, exactly like the live
   bystadium.com footer: a button carrying accessiBe's custom-trigger attribute (`data-acsb-custom-trigger`)
   and the stock accessiBe script (`<script id="accessibe" src=".../app.js" async defer>`), with NO inline
   init — accessiBe configures itself from the account that owns the domain (colours, language, statement
   link, hidden floating icon), so changes made in the accessiBe dashboard apply here too.

   The script is not in the initial page load: it is fetched the first time someone asks for it, so it never
   costs visitors who don't use it (see PERFORMANCE_AUDIT.md). Once it has initialised, the click is replayed so
   the panel opens on the very first press.

   accessiBe only serves its interface on domains registered in the account. On any other host (localhost,
   an unregistered staging domain) the script loads but draws nothing — the button then reports it as
   unavailable instead of silently doing nothing. */

const ACSB_SRC = "https://acsbapp.com/apps/app/dist/js/app.js";

type AcsbWindow = Window & { acsbJS?: { initialized?: boolean } };

let acsbReady: Promise<void> | null = null;

function loadAcsb(): Promise<void> {
  if (acsbReady) return acsbReady;
  acsbReady = new Promise<void>((resolve, reject) => {
    const fail = () => {
      acsbReady = null; // let the next click try again
      reject(new Error("accessiBe is not available on this domain"));
    };
    // wait (max ~6s) for accessiBe to initialise and draw its widget
    const poll = () => {
      let tries = 0;
      const timer = window.setInterval(() => {
        tries += 1;
        const ready =
          (window as AcsbWindow).acsbJS?.initialized && document.querySelector(".acsb-trigger, .acsb-widget");
        if (ready) {
          window.clearInterval(timer);
          resolve();
        } else if (tries > 60) {
          window.clearInterval(timer);
          fail();
        }
      }, 100);
    };
    // a retry after a failed attempt reuses the script that is already in the page
    if (document.getElementById("accessibe")) return poll();
    const script = document.createElement("script");
    script.id = "accessibe";
    script.src = ACSB_SRC;
    script.async = true;
    script.defer = true;
    script.onerror = fail;
    script.onload = poll;
    document.head.appendChild(script);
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
