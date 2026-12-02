/* Closing band shared by /impact and every /impact/<team> page (Figma
   "proof" frames, e.g. 3998:13969): the section above the CTA (case studies
   or "The proof") sits on white that ramps through neutral greys into #111111
   (--gradient-impact-closing), then the standard ClosingCTA card and the
   footer divider. ClosingCTA carries its own lg:pt-40 (Figma's 160). */

import type { ReactNode } from "react";

import ClosingCTA from "./ClosingCTA";

export type ImpactClosingProps = {
  children: ReactNode;
  /* Optional strip that sits on the DARK end of the ramp (e.g. the "More ways to connect"
     logo strip). `children` then sit on plain white and the white → #111111 ramp starts right
     below them, so the strip never lands on mid-grey where neither dark nor light text reads. */
  dark?: ReactNode;
  cta: {
    caption?: string;
    title: ReactNode;
    description: ReactNode;
    primary: { label: string; href: string };
    secondary?: { label: string; href: string };
  };
};

export default function ImpactClosing({ children, dark, cta }: ImpactClosingProps) {
  if (dark) {
    return (
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-16 bg-white md:gap-24 lg:gap-40">{children}</div>
        <div className="relative bg-[#111111]">
          {/* the ramp: white at the top edge → #111111 by ~30rem, then solid */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[image:var(--gradient-impact-closing)]"
          />
          <div className="relative pt-[14rem] md:pt-[15rem] lg:pt-[18rem]">{dark}</div>
          <ClosingCTA
            caption={cta.caption}
            title={cta.title}
            description={cta.description}
            descriptionClassName="max-w-[44rem] lg:max-w-[48rem]"
            ctaOneLabel={cta.primary.label}
            ctaOneLink={cta.primary.href}
            ctaOneVariant="white"
            ctaTwoLabel={cta.secondary?.label}
            ctaTwoLink={cta.secondary?.href}
            ctaTwoVariant="secondary"
            backgroundColor="transparent"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="bg-[image:var(--gradient-impact-closing)]">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-16 md:gap-24 lg:gap-40">{children}</div>
      <ClosingCTA
        caption={cta.caption}
        title={cta.title}
        description={cta.description}
        descriptionClassName="max-w-[44rem] lg:max-w-[48rem]"
        ctaOneLabel={cta.primary.label}
        ctaOneLink={cta.primary.href}
        ctaOneVariant="white"
        ctaTwoLabel={cta.secondary?.label}
        ctaTwoLink={cta.secondary?.href}
        ctaTwoVariant="secondary"
        backgroundColor="transparent"
      />
    </div>
  );
}
