import type { Metadata } from "next";

import JsonLd from "@/app/components/seo/JsonLd";
import { seoMetadata } from "@/app/lib/seo/metadata";

import ImageShowcase from "@/app/components/common/ImageShowcase";
import IntegrationDetail from "@/app/components/common/IntegrationDetail";
import PillTabs from "@/app/components/common/PillTabs";
import StepCards from "@/app/components/common/StepCards";
import WebhookSequence from "@/app/components/impact/batch3/WebhookSequence";
import { LINKS } from "@/app/components/impact/shared";
import VectorCard from "@/app/components/cards/VectorCard";
import tabSales from "@/public/integrations/webhooks/tab-sales.webp";
import tabPeople from "@/public/integrations/webhooks/tab-people.webp";
import tabMarketing from "@/public/integrations/webhooks/tab-marketing.webp";
import tabEvents from "@/public/integrations/webhooks/tab-events.webp";


export const metadata: Metadata = seoMetadata("/integrations/webhooks");

/* /integrations/webhooks — Figma n9SjmDjzB1PeZAYJ5w43fr → 3873:6995. Tabs
   other than "Sales & customer teams" have no Figma content (placeholder
   copy). */

const DOCS = "https://help.bystadium.com/hc/en-us";

export default function WebhooksPage() {
  return (
    <>
      <JsonLd path="/integrations/webhooks" />
      <IntegrationDetail
        hero={{
          eyebrow: "Webhooks",
          title: "Turn business events into automatic rewards",
          description: "Use business activity to trigger gifts and rewards from Stadium.",
          primaryCta: { label: "Talk to sales", href: LINKS.sales },
          secondaryCta: { label: "View webhook documentation", href: DOCS },
        }}
        heroVisual={<WebhookSequence />}
        heroVisualWidth="36.25rem"
        closingSections={
          <StepCards
            caption="How it works"
            captionColor="#16171b"
            title="Set up in 3 steps"
            cta={{ label: "View webhook documentation", href: DOCS }}
            items={[
              {
                title: "Create an Automation",
                description: "Select ‘Webhook’ as your automation type.",
                content: <VectorCard src="/cards/integrations-webhooks/StepCreate.svg" alt="New automation dialog with Webhook selected as the automation type" width={265} height={332} />,
                desktopVisualWidth: 265,
              },
              {
                title: "Configure Your Gift",
                description: "Choose the gift, wallet and message to send.",
                content: <VectorCard src="/cards/integrations-webhooks/StepConfigure.svg" alt="Gift details with the Welcome kit selected, wallet, message and recipient settings, and the Send automatically toggle on" width={265} height={332} />,
                desktopVisualWidth: 265,
              },
              {
                title: "Connect Your Webhook",
                description: "Paste the URL into your system and send a test event.",
                content: <VectorCard src="/cards/integrations-webhooks/StepConnect.svg" alt="Webhook URL and masked API key copy fields with a Test event received confirmation" width={265} height={332} />,
                desktopVisualWidth: 265,
              },
            ]}
          />
        }
        moreWays={{
          title: "Simplify more of your workflows",
          description: "Explore HRIS, Zapier, APIs, and other integration options.",
        }}
        cta={{
          title: "Scale rewards without adding manual work",
          description: "Make timely sends part of every workflow.",
          primary: { label: "Talk to sales", href: LINKS.sales },
          secondary: { label: "View webhook documentation", href: DOCS },
        }}
      >
        <ImageShowcase
          caption="Custom workflows"
          title="Go beyond pre-built integrations"
          description="Use webhooks to automate sends from your existing systems."
          graphic={<VectorCard src="/cards/integrations-webhooks/Admin.svg" alt="Webhook automation with an endpoint URL, a secret, and a list of recent deliveries from an ATS" width={1276} height={805} />}
          framed={false}
        />

        <PillTabs
          caption="Use cases"
          captionColor="#16171b"
          title="Automate rewards across teams"
          description="Use events from your systems to start each send."
          autoAdvance={false}
          items={[
            {
              name: "Sales & customer teams",
              tab: "Sales & customer teams",
              title: "Strengthen Customer Relationships", image: tabSales, imageAlt: "Two people signing paperwork across a desk after a closed deal",
              description: "Follow up on closed deals and customer milestones.",
            },
            { name: "People teams", tab: "People teams", title: "Welcome and celebrate employees", image: tabPeople, imageAlt: "Two colleagues talking warmly while holding paperwork", description: "Send gifts when a candidate is hired or an anniversary arrives." },
            { name: "Marketing", tab: "Marketing", title: "Reward campaign engagement", image: tabMarketing, imageAlt: "A marketer with headphones unpacking a gift box on a sofa", description: "Trigger a send when a lead takes a key action." },
            { name: "Events & communities", tab: "Events & communities", title: "Thank your community", image: tabEvents, imageAlt: "Community members chatting around a table at an event", description: "Send a reward when someone attends, contributes, or joins." },
          ]}
        />
      </IntegrationDetail>
    </>
  );
}
