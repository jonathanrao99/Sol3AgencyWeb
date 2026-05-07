import type { Metadata } from "next";
import { CalEmbed } from "@/components/CalEmbed";
import { Container } from "@/components/Container";
import { FaqSection } from "@/components/FaqSection";
import { Reveal } from "@/components/Reveal";
import { faqItems } from "@/lib/content/faq";
import { faqSection } from "@/lib/content/home";
import { getSiteUrl } from "@/lib/site";

const site = getSiteUrl();
const SITE_TITLE = "DesignLab - Framer template for design agencies";
const SITE_DESCRIPTION =
  "Designlab is a modern Framer website template for design agencies — featuring a fast launch process, high-converting design, integrated booking, and a sleek portfolio to showcase your work.";

/** From SaveWeb2ZIP `book-a-call` export (`calLink`). */
const CAL_LINK = "rick/get-rick-rolled";

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: `${site}/book-a-call` },
  openGraph: { url: `${site}/book-a-call` },
};

export default function BookACallPage() {
  return (
    <>
      <Container className="py-12 tablet:py-16">
        <Reveal>
          <h1 className="font-heading text-center text-4xl font-medium tracking-tight text-ink tablet:text-5xl desktop:text-[60px]">
            Book your free consultation
          </h1>
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl">
          <CalEmbed calLink={CAL_LINK} />
        </div>
      </Container>
      <FaqSection
        items={faqItems}
        pre={faqSection.pre}
        titleLine1={faqSection.titleLine1}
        titleLine2={faqSection.titleLine2}
      />
    </>
  );
}
