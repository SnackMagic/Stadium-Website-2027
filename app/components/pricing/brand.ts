/* /pricing — `?from_brand=<brand>` theming. Mirrors bystadium.com/go/pricing, where a visitor
   arriving from a sister brand sees (1) a brand-tinted page ground, (2) a white
   "Stadium | <Brand>" co-brand pill above the headline, and (3) every "Talk to sales" link
   tagged with `sourceOrigin=<brand>` so the lead is attributed. Anything else
   (no param, `stadium`, unknown values) is the default Stadium page.

   Single source of truth for both the server page and the client modal. */

export const PRICING_BRANDS = ["confetti", "swagmagic", "snackmagic"] as const;
export type PricingBrand = (typeof PRICING_BRANDS)[number];

type Logo = { src: string; alt: string; widthClass: string; heightClass: string };

export type PricingBrandTheme = {
  /** pill label for assistive tech, e.g. "Stadium and Confetti" */
  label: string;
  /** CSS `background` for the hero + comparison area (live-page colours, sampled 2026-11-30) */
  background: string;
  /** colour the Book-a-Demo band fades from — must equal the bottom of `background` */
  ground: string;
  /** partner wordmark shown right of the divider (Stadium's own mark is shared) */
  logo: Logo;
};

export const STADIUM_BRAND_LOGO: Logo = {
  src: "/pricing/brands/stadium.svg",
  alt: "Stadium",
  widthClass: "w-[5.625rem]", // 90
  heightClass: "h-[1.375rem]", // 22
};

export const PRICING_BRAND_THEMES: Record<PricingBrand, PricingBrandTheme> = {
  /* live: 5-stop vertical gradient, lilac → blush → lilac-white → periwinkle → lilac-white */
  confetti: {
    label: "Stadium and Confetti",
    background:
      "linear-gradient(#f3eeff, #fff4f7 19%, #faf6ff 40%, #d9e8ff 78%, #f6f1ff 97%)",
    ground: "#f6f1ff",
    logo: { src: "/pricing/brands/confetti.svg", alt: "Confetti", widthClass: "w-[5.625rem]", heightClass: "h-[1.375rem]" }, // 90×22
  },
  swagmagic: {
    label: "Stadium and Swagmagic",
    background: "#eff9eb",
    ground: "#eff9eb",
    logo: { src: "/pricing/brands/swagmagic.svg", alt: "Swagmagic", widthClass: "w-[7.5625rem]", heightClass: "h-[1.375rem]" }, // 121×22
  },
  snackmagic: {
    label: "Stadium and Snackmagic",
    background: "#ebf4ff",
    ground: "#ebf4ff",
    logo: { src: "/pricing/brands/snackmagic.svg", alt: "Snackmagic", widthClass: "w-[8.1875rem]", heightClass: "h-[1.5625rem]" }, // 131×25
  },
};

/** Accepts a raw `from_brand` value (string, repeated param array, or undefined). */
export function parsePricingBrand(raw: string | string[] | null | undefined): PricingBrand | undefined {
  const v = (Array.isArray(raw) ? raw[0] : raw)?.trim().toLowerCase();
  return PRICING_BRANDS.find((b) => b === v);
}

/* "Talk to sales" jumps to the on-page Book a Demo form via a relative `?query`, which
   REPLACES the current query string — so the brand must be re-sent or the theme would
   vanish on click. `sourceOrigin` is read by BookACallForm and forwarded as source_origin. */
export function talkToSalesHref(passName: string, brand?: PricingBrand): string {
  const q = `interestedPackage=${encodeURIComponent(passName)}`;
  return `?${brand ? `${q}&from_brand=${brand}&sourceOrigin=${brand}` : q}#book-a-demo`;
}
