import { lengthDiscountNote, lineLabel } from "@/lib/pricing/fence-price-labels";
import Link from "next/link";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { FEATURED_PRICE_PLANS } from "@/lib/pricing/featured-plans";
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
import { PriceCard } from "./PriceCard";
import { PricingAddons } from "./PricingAddons";
import { PricingIncluded } from "./PricingIncluded";

export function PricingSection() {
  return (
    <section id="prices" className={`scroll-mt-24 bg-surface ${HOME_SECTION_PY}`}>
      <div className={SECTION_CONTAINER}>
        <div className="max-w-2xl">
          <p className={SECTION_LABEL}>Понятные цены</p>
          <h2 className={HOME_SECTION_TITLE}>Сколько стоит забор под ключ</h2>
          <p className={HOME_SECTION_DESC}>
            Для дачи в Архангельске и области 30 м глухого забора из профнастила высотой 1,8 м
            обойдутся в {lineLabel("profnastil", 1.8, 30)} с установкой.
            Ворота и калитку считаем отдельно. {lengthDiscountNote}
          </p>
          <Link href="/sovety/zabor-dlya-dachi" className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#bfdfca] bg-[#eff8f2] px-3 py-2 text-center text-sm font-semibold text-[#116238] hover:bg-[#e3f3e8] sm:w-auto sm:px-5 sm:text-base">
            Сравнить заборы для дачи →
          </Link>
        </div>

        <div
          className={`${HOME_SECTION_CONTENT_MT} flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-6`}
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-2">
            {FEATURED_PRICE_PLANS.map((plan) => (
              <PriceCard key={plan.fenceTypeId} plan={plan} />
            ))}
          </div>

          <div className="hidden lg:block">
            <PricingIncluded compactMobile />
          </div>
        </div>

        <div className="mt-3 hidden border-t border-border pt-4 lg:mt-6 lg:block lg:pt-5">
          <PricingAddons />
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <Link href="#calculator" className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border border-[#95c6a8] bg-white px-4 text-sm font-semibold text-[#116238] hover:bg-[#eff8f2] sm:w-auto sm:text-base">
            Все варианты в калькуляторе →
          </Link>
          <a href={PHONE_HREF} className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#116238]">
            <svg className="size-5" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 3h4l2 5-3 2a16 16 0 0 0 7 7l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 2 5c0-1 1-2 2-2Z" />
            </svg>
            {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
