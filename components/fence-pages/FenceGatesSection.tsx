import { GateArt } from "./GateArt";
import Link from "next/link";
import type { FencePageGateOption } from "@/lib/fence-pages/types";
import {
  SECTION_CONTAINER,
  SECTION_CONTENT_MT,
  SECTION_DESC,
  FENCE_SECTION_PY,
  SECTION_TITLE,
} from "@/lib/section-styles";

type FenceGatesSectionProps = {
  title: string;
  intro?: string;
  items: FencePageGateOption[];
};

function GateCard({ item }: { item: FencePageGateOption }) {
  const href = item.published && item.href;
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#dae7df] bg-white shadow-sm">
      <GateArt title={item.title} />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-bold tracking-tight text-[#12271b]">{item.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#485b50]">{item.description}</p>
        <div className="mt-auto pt-3">
          {item.priceNote && <p className="text-sm font-semibold text-[#116139]">{item.priceNote}</p>}
          {href && (
            <Link href={href} aria-label={`Подробнее — ${item.title}`} className="zp-more mt-4 before:absolute before:inset-0">
              Подробнее
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export function FenceGatesSection({
  title,
  intro,
  items,
}: FenceGatesSectionProps) {
  return (
    <section className={`bg-surface ${FENCE_SECTION_PY}`}>
      <div className={SECTION_CONTAINER}>
        <div className="max-w-2xl">
          <h2 className={SECTION_TITLE.replace("mt-2 ", "")}>{title}</h2>
          {intro ? <p className={SECTION_DESC}>{intro}</p> : null}
        </div>

        <ul
          className={`${SECTION_CONTENT_MT} grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5`}
        >
          {items.map((item) => (
            <li key={item.title}>
              <GateCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
