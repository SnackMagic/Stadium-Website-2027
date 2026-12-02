/* Dark pill CTA used under sections across the /impact and platform pages
   (Figma e.g. "Explore all integrations" 4293:6057): #16171b r100, h40
   (system button height), px22, Overpass SemiBold 12 +1.16 uppercase white. */

export type PillLinkProps = { label: string; href: string; className?: string; tone?: "dark" | "light" };

const TONES = {
  dark: "bg-pricing-ink text-white shadow-button inset-shadow-button-dark hover:bg-[#2a2b30] focus-visible:outline-pricing-ink",
  /* white pill for the dark end of a gradient */
  light: "bg-white text-pricing-ink hover:bg-[#ececee] focus-visible:outline-white",
};

export default function PillLink({ label, href, className = "", tone = "dark" }: PillLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-button-h w-fit shrink-0 items-center justify-center rounded-full px-[1.375rem] font-sans text-button-primary uppercase transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 ${TONES[tone]} ${className}`}
    >
      <span className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">{label}</span>
    </a>
  );
}
