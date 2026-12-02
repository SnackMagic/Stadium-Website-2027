"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Collapsible sections for long-form static pages (same behaviour as the accordions on the live
   bystadium.com page: every item starts closed, items open independently, chevron points down when
   closed and up when open). Built on native <details>/<summary>, so it works without JS, with the
   keyboard (Enter / Space on the summary) and with screen readers.

   Usage inside an `app/<route>/page.mdx` that renders <StaticPage>:

     import { Accordion, AccordionItem } from "@/app/components/page/StaticPageAccordion";

     <Accordion>
       <AccordionItem id="option-1" title="Option 1: Subdomain on our domain">

       Markdown content (leave blank lines around it)…

       </AccordionItem>
     </Accordion>

   An item with an `id` is deep-linkable: /page#option-1 opens it and scrolls to it. */

const ANCHOR_OFFSET = "scroll-mt-40 lg:scroll-mt-28";

export function Accordion({ children }: { children: ReactNode }) {
  return <div className="my-2 border-t border-grey-200">{children}</div>;
}

export function AccordionItem({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  // open + scroll when the URL hash points at this item (on load and when the hash changes)
  useEffect(() => {
    if (!id) return;
    const sync = () => {
      if (window.location.hash !== `#${id}`) return;
      const el = ref.current;
      if (!el) return;
      el.open = true;
      el.scrollIntoView({ block: "start" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [id]);

  return (
    <details ref={ref} id={id} className={`group border-b border-grey-200 ${ANCHOR_OFFSET}`}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-body-lg font-medium text-grey-800 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-grey-800 [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-5 shrink-0 text-grey-500 transition-transform duration-200 group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="flex flex-col gap-5 pb-8 pt-1">{children}</div>
    </details>
  );
}
