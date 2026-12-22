import Image from "next/image";
import { TrackedCityLink } from "@/components/analytics/TrackedCityLink";
import {
  CITIES_HUB_CARDS,
  CITIES_HUB_SECONDARY_AREAS,
} from "@/lib/homepage/cities-hub";
import {
  HOME_SECTION_CONTENT_MT,
  HOME_SECTION_DESC,
  HOME_SECTION_PY,
  HOME_SECTION_TITLE,
} from "@/lib/homepage/mobile-styles";
import {
  SECTION_CONTAINER,
  SECTION_LABEL,
} from "@/lib/section-styles";

function CityHubCard({ card }: { card: (typeof CITIES_HUB_CARDS)[number] }) {
  return (
    <TrackedCityLink
      href={card.href}
      city={card.name}
      className="group flex items-center gap-3 overflow-hidden rounded-2xl border border-border bg-white p-2 transition-colors hover:border-accent-text sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
    >
      <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl sm:aspect-video sm:size-auto sm:rounded-none">
        <Image src={card.image} alt={card.imageAlt} fill sizes="(max-width: 639px) 72px, 33vw" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1 sm:p-4">
        <h3 className="font-bold tracking-tight text-foreground group-hover:text-accent-text sm:text-lg lg:text-2xl">
          {card.name}
        </h3>
        <p className="mt-1 text-[0.8125rem] leading-snug text-[#526059] sm:text-sm lg:text-base">
          <span className="lg:hidden">{card.shortDescription}</span>
          <span className="hidden lg:inline">{card.fullDescription}</span>
        </p>
      </div>
      <span className="hidden p-4 pt-0 font-semibold text-accent-text sm:block">{card.ctaLabel}</span>
      <span aria-hidden="true" className="pr-1 text-lg text-accent-text sm:hidden">→</span>
    </TrackedCityLink>
  );
}

export function CitiesHubSection() {
  return (
    <section className={`scroll-mt-24 bg-[#f5f5f5] ${HOME_SECTION_PY}`}>
      <div className={SECTION_CONTAINER}>
        <div className="max-w-2xl">
          <p className={SECTION_LABEL}>География работ</p>
          <h2 className={HOME_SECTION_TITLE}>
            Устанавливаем заборы в трёх городах
          </h2>
          <p className={HOME_SECTION_DESC}>
            Работаем в Архангельске, Северодвинске, Новодвинске и выезжаем в
            ближайшие районы.
          </p>
        </div>

        <div
          className={`${HOME_SECTION_CONTENT_MT} grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-3 lg:gap-5`}
        >
          {CITIES_HUB_CARDS.map((card) => (
            <CityHubCard key={card.href} card={card} />
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-1 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-1">
          <p className="text-sm font-semibold text-foreground">
            Также работаем:
          </p>
          {CITIES_HUB_SECONDARY_AREAS.map((area, index) => (
            <span key={area.href} className="inline-flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="hidden text-muted sm:inline">
                  ·
                </span>
              ) : null}
              <TrackedCityLink
                href={area.href}
                city={area.name}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-accent-text"
              >
                {area.name} →
              </TrackedCityLink>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
