import Image from "next/image";
import Link from "next/link";
import type { FenceCatalogItem } from "@/lib/catalog/fence-types";

export function FenceTypeCard({ item }: { item: FenceCatalogItem }) {
  return (
    <article className="flex min-w-0 flex-col">
      <Link href={item.href} className="group block">
        <div className="relative aspect-[5/4] overflow-hidden rounded-xl lg:aspect-[16/10] lg:rounded-2xl">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            className="object-cover"
            style={item.imageObjectPosition ? { objectPosition: item.imageObjectPosition } : undefined}
          />
        </div>
        <h3 className="mt-3 text-[clamp(0.8125rem,3.7vw,1.125rem)] font-bold leading-tight tracking-tight text-[#12271b] transition-colors [overflow-wrap:anywhere] group-hover:text-accent-text lg:mt-4 lg:text-xl">
          {item.title === "Металлоштакетник" ? <>Металло&shy;штакетник</> : item.title}
        </h3>
      </Link>
      <p className="mt-2 hidden text-[0.9375rem] leading-relaxed text-muted lg:block">
        {item.description}
      </p>
      <div className="mt-auto pt-1.5 lg:pt-4">
        <p className="text-[clamp(0.8125rem,3.65vw,1.0625rem)] font-semibold leading-snug tracking-tight text-[#365344] lg:text-lg">
          {item.priceLabel}
        </p>
        <Link
          href={`${item.href}#calculator`}
          aria-label={`Рассчитать стоимость — ${item.title}`}
          className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#11783f] px-2 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b6333] active:bg-[#094f2b] sm:text-base"
        >
          <svg className="size-[18px] shrink-0 max-[359px]:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <rect x="4" y="2" width="16" height="20" rx="3" />
            <path d="M8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1" />
          </svg>
          <span>Рассчитать<span className="hidden lg:inline"> стоимость</span></span>
        </Link>
        <Link
          href={item.href}
          aria-label={`Подробнее — ${item.title}`}
          className="mt-1 flex min-h-11 items-center justify-center gap-1.5 text-sm font-semibold text-[#116a38] hover:underline"
        >
          Подробнее <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
