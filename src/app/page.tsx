import type { Metadata } from "next";
import { BenefitsGrid } from "@/components/home/BenefitsGrid";
import { FeaturedStrip } from "@/components/home/FeaturedStrip";
import { Hero } from "@/components/home/Hero";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { PricingCards } from "@/components/home/PricingCards";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Team } from "@/components/home/Team";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/FaqSection";
import { faqItems } from "@/lib/content/faq";
import { faqSection } from "@/lib/content/home";
import { getSiteUrl } from "@/lib/site";

const site = getSiteUrl();

export const metadata: Metadata = {
  alternates: { canonical: `${site}/` },
  openGraph: { url: `${site}/` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProcessSteps />
      <FeaturedStrip />
      <BenefitsGrid />
      <Testimonials />
      <PortfolioPreview />
      <Team />
      <PricingCards />
      <FaqSection
        items={faqItems}
        pre={faqSection.pre}
        titleLine1={faqSection.titleLine1}
        titleLine2={faqSection.titleLine2}
      />
    </>
  );
}
