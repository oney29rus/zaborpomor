import Link from "next/link";
import type { FeaturedPricePlan } from "@/lib/pricing/featured-plans";
import { getPlanPriceLabel, getPlanTitle } from "@/lib/pricing/resolve-plan";

export function PriceCard({ plan }: { plan: FeaturedPricePlan }) {
  const title = getPlanTitle(plan.fenceTypeId);
  const slug = plan.fenceTypeId === "svarka-setka" ? "svarnaya-setka" : plan.fenceTypeId;

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-[#dce8df] bg-white px-2 min-[340px]:px-2.5 pt-3.5 pb-4 shadow-sm min-[375px]:px-3 sm:p-5">
      <h3 className="text-[clamp(0.8125rem,3.4vw,1.125rem)] font-bold leading-snug tracking-tight text-[#12271b] [overflow-wrap:anywhere]">
        {title === "Металлоштакетник" ? <>Металло&shy;штакетник</> : title}
      </h3>
      <p className="mt-1 hidden text-sm leading-snug text-muted lg:block">{plan.caption}</p>
      <div className="mt-auto pt-2.5">
        <p className="text-[clamp(0.75rem,3.65vw,1.25rem)] font-bold leading-snug tracking-tight text-[#145b37]">
          {getPlanPriceLabel(plan.fenceTypeId)}
        </p>
        <p className="mt-0.5 text-xs text-[#55645b] sm:text-sm">при высоте 1,5 м</p>
        <Link
          href={`/zabory/${slug}#calculator`}
          aria-label={`Рассчитать стоимость — ${title}`}
          className="zp-action mt-3.5 flex min-h-11 items-center justify-center gap-2 px-1 py-2 text-[0.8125rem] font-semibold min-[375px]:text-sm sm:text-base"
        >
          Рассчитать
          <svg className="size-4 shrink-0 max-[359px]:hidden" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10h13m-5-5 5 5-5 5" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
