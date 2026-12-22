import Image from "next/image";
import Link from "next/link";
import type { FenceCatalogItem } from "@/lib/catalog/fence-types";

type CompactFenceTypeCardProps = {
  item: FenceCatalogItem;
};

function CompactFenceImage({ item }: { item: FenceCatalogItem }) {
  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-border/60">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="object-cover"
        style={
          item.imageObjectPosition
            ? { objectPosition: item.imageObjectPosition }
            : undefined
        }
      />
    </div>
  );
}

export function CompactFenceTypeCard({ item }: CompactFenceTypeCardProps) {
  return (
    <article className="flex h-full flex-col">
      <Link href={item.href} className="block">
        <CompactFenceImage item={item} />
      </Link>

      <div className="mt-2.5 flex flex-1 flex-col">
        <h3 className="text-[clamp(0.8125rem,3.55vw,1rem)] font-bold tracking-tight [overflow-wrap:anywhere] leading-snug text-foreground sm:text-base">
          <Link
            href={item.href}
            className="transition-colors hover:text-accent"
          >
            {item.title === "Металлоштакетник" ? <>Металло&shy;штакетник</> : item.title}
          </Link>
        </h3>

        <p className="mt-1.5 text-[clamp(0.8125rem,3.55vw,1rem)] font-semibold tracking-tight text-[#145b37]">
          {item.priceLabel}
        </p>

        <p className="mt-1 mb-3 line-clamp-2 text-xs leading-snug text-muted sm:text-sm">
          {item.description}
        </p>

        <Link
          href={item.href}
          className="zp-detail mt-auto"
        >
          Подробнее →
        </Link>
      </div>
    </article>
  );
}
