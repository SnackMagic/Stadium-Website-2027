import type { Metadata } from "next";

import CalloutCard from "@/app/components/common/CalloutCard";
import HorizontalCarousel from "@/app/components/common/HorizontalCarousel";
import Footprint from "@/app/components/cards/csr/Footprint";
import ImageShowcase from "@/app/components/common/ImageShowcase";
import IntegrationDetail from "@/app/components/common/IntegrationDetail";
import SplitFeature from "@/app/components/common/SplitFeature";
import CsrImpact from "@/app/components/impact/batch3/CsrImpact";
import { LINKS } from "@/app/components/impact/shared";

import catalogFilters from "@/public/csr/catalog-filters.webp";
import giveBack from "@/public/csr/give-back.webp";
import madeToOrder from "@/public/csr/made-to-order.webp";
import statement from "@/public/csr/statement.webp";
import collectionGifting from "@/public/csr/collection-gifting.webp";
import collectionRecognition from "@/public/csr/collection-recognition.webp";
import collectionSnacks from "@/public/csr/collection-snacks.webp";
import collectionSwag from "@/public/csr/collection-swag.webp";

export const metadata: Metadata = {
  title: "Sustainability & Impact — Better choices, built into every send | Stadium",
  description: "Cut waste, simplify sourcing, fulfill locally, and support social impact.",
};

/* /csr — Figma n9SjmDjzB1PeZAYJ5w43fr → 3876:14003 (photos synced in the Batch 3 image pass). */

export default function CsrPage() {
  return (
    <IntegrationDetail
      hero={{
        eyebrow: "Sustainability & impact",
        title: "Better choices, built into every send",
        description: "Cut waste, simplify sourcing, fulfill locally, and support social impact.",
        primaryCta: { label: "Talk to sales", href: LINKS.sales },
        secondaryCta: { label: "Explore the platform", href: LINKS.platform },
      }}
      heroVisual={<CsrImpact />}
      heroVisualWidth="36.25rem"
      closingSections={
        <>
          <HorizontalCarousel
            variant="collection"
            transparent
            caption="Curated collections"
            captionColor="#16171b"
            title="Make sustainable shopping easier"
            description="Choose from curated shops and snack boxes built around sustainability and social impact."
            items={[
              { title: "Recognition", description: "Kudos, points, and rewards.", image: collectionRecognition, alt: "A gift box with a mug, a woven throw and jam" },
              { title: "Swag", description: "Branded shops, kits, and global fulfillment.", image: collectionSwag, alt: "A water bottle, tote bag and notebook with a matching brand mark" },
              { title: "Snacks", description: "Curated snack boxes with dietary needs built in.", image: collectionSnacks, alt: "An open Snackmagic box of snacks and drinks" },
              { title: "Gifting", description: "Employee choice, personalized sends, and global delivery.", image: collectionGifting, alt: "A folded sweatshirt, cap and tote bag" },
            ]}
          />
          <CalloutCard
            caption="Responsible business"
            title="Modern Slavery Statement"
            description="Read Stadium’s statement on modern slavery and responsible business practices."
            cta={{ label: "Download statement", href: "mailto:hi@bystadium.com?subject=Modern%20Slavery%20Statement" }}
            image={statement}
            imageAlt="A hand holding a printed Modern Slavery Statement on a desk"
          />
        </>
      }
      cta={{
        title: "Ready to rethink how you send at scale?",
        description: "See how Stadium brings sustainability and social impact to global gifting and swag programs.",
        primary: { label: "Talk to sales", href: LINKS.sales },
      }}
    >
      <SplitFeature
        caption="On-demand swag"
        title="Produce swag only after it’s chosen"
        description="Reduce excess inventory by producing items after recipients make their selection."
        image={madeToOrder}
        imageAlt="A screen printer pressing a design onto a shirt in a workshop"
      />

      <SplitFeature
        reverse
        caption="Responsible sourcing"
        title="Source products that reflect your company’s values"
        description="Explore sustainable products alongside small, emerging, women-owned, and other diverse brands."
        image={catalogFilters}
        imageAlt="Two people reviewing sustainable tote bags in a small maker studio"
      />

      <ImageShowcase
        caption="Global fulfillment"
        title="Reduce the footprint of global programs"
        description="Local fulfillment across 170+ countries means fewer miles in transit and lower emissions."
        graphic={<Footprint />}
        framed={false}
        footnote="Our packaging uses recycled materials and non-toxic colors."
      />

      <SplitFeature
        caption="Snack & Give Back"
        title="Create impact beyond your recipients"
        description={
          <>
            Through <a href={LINKS.snacks}>Snack &amp; Give Back</a>, Stadium donates snacks to organizations in need.
          </>
        }
        cta={{ label: "Nominate an organization", href: LINKS.sales }}
        image={giveBack}
        imageAlt="Volunteers sorting donated snacks in a community pantry"
      />
    </IntegrationDetail>
  );
}
