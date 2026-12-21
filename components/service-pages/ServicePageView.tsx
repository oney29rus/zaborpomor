import Link from "next/link";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import { PileEstimate } from "./PileEstimate";
import { FinalCtaSection } from "@/components/cta/FinalCtaSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FenceFaqSection } from "@/components/fence-pages/FenceFaqSection";
import { FenceGeoSection } from "@/components/fence-pages/FenceGeoSection";
import { FenceIncludesSection } from "@/components/fence-pages/FenceIncludesSection";
import { FencePricingSection } from "@/components/fence-pages/FencePricingSection";
import { FenceProcessSection } from "@/components/fence-pages/FenceProcessSection";
import { FenceRelatedLinks } from "@/components/fence-pages/FenceRelatedLinks";
import { FenceVariantsSection } from "@/components/fence-pages/FenceVariantsSection";
import { FenceWhyUsSection } from "@/components/fence-pages/FenceWhyUsSection";
import { ServiceHero } from "@/components/fence-pages/ServiceHero";
import { SpecsStrip } from "@/components/fence-pages/SpecsStrip";
import type { ServicePageContent } from "@/lib/service-pages/types";
import {
  buildBreadcrumbJsonLd,
  buildFaqPageJsonLd,
} from "@/lib/seo/json-ld";
import { publicImageExists } from "@/lib/services/images";
import { GateEstimate } from "./GateEstimate";
import { ServiceWorksSection } from "./ServiceWorksSection";

type ServicePageViewProps = {
  content: ServicePageContent;
};

export function ServicePageView({ content }: ServicePageViewProps) {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(
    content.breadcrumbs.map((item) => ({
      name: item.label,
      path: item.href,
    })),
  );
  const faqJsonLd = buildFaqPageJsonLd(content.faq.items);

  const isGate = content.slug === "otkatnye" || content.slug === "raspashnye";
  const hero = {
    ...content.hero,
    primaryCtaHref: isGate ? "#gate-price" : content.hero.primaryCtaHref,
    image:
      content.hero.image && publicImageExists(content.hero.image)
        ? content.hero.image
        : null,
    imageSourcePath: content.hero.image ?? content.hero.imageSourcePath,
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Header />
      <main className="flex flex-1 flex-col">
        <ServiceHero
          breadcrumbs={<Breadcrumbs items={content.breadcrumbs} />}
          hero={hero}
        />
        {content.specs ? <SpecsStrip specs={content.specs} /> : null}
        {isGate ? (
          <GateEstimate sliding={content.slug === "otkatnye"} automation={content.automation} />
        ) : <FencePricingSection pricing={content.pricing} />}
        {content.slug === "vintovye-svai" && <PileEstimate />}
        {isGate && (
          <div className="bg-[#edf5ee] py-5">
            <div className={SECTION_CONTAINER}>
              <Link className="font-semibold text-accent-text" href="/sovety/vybor-vorot">
                Сравнить распашные и откатные ворота отдельно и вместе с забором →
              </Link>
            </div>
          </div>
        )}
        <FenceIncludesSection includes={content.includes} />
        {content.variants ? (
          <FenceVariantsSection
            title={content.variants.title}
            items={content.variants.items}
          />
        ) : null}
        {content.features ? (
          <FenceWhyUsSection
            title={content.features.title}
            points={content.features.points}
            className="bg-background"
          />
        ) : null}
        <ServiceWorksSection
          title={content.works.title}
          sectionId={`${content.slug}-works`}
          projectSlugs={content.works.projectSlugs}
        />
        <FenceProcessSection
          title={content.process.title}
          steps={content.process.steps}
        />
        <FenceFaqSection faq={content.faq} />
        {content.relatedLinks ? (
          <FenceRelatedLinks
            relatedFences={{
              title: content.relatedLinks.title,
              links: content.relatedLinks.links,
            }}
          />
        ) : null}
        <FenceGeoSection geo={content.geo} />
        <div id="request">
          <FinalCtaSection
            label={content.cta.label}
            title={content.cta.title}
            description={content.cta.description}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
