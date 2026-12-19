import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/calculator/format";
import { getCalculatorFenceTypesSortedByPrice } from "@/lib/calculator/prices";
import { CITIES, HERO_BENEFITS } from "@/lib/constants";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";
import { WORKS_ALL_HREF } from "@/lib/works/projects";

const icons = {
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  camera: "M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  gallery: "M7 3h13a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM2 7v12a2 2 0 0 0 2 2h13M6 14l4-4 3 3 3-4 5 5M11 7h.01",
  calculator: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1",
  "Своё производство": "M3 21V9l6 4V9l6 4 1-10h3l2 18H3ZM7 17h1m3 0h1m3 0h1",
  "Гарантия 24 месяца": "M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5ZM8.5 12l2.5 2.5L16 9",
  "Бесплатный замер": "M2 16 16 2l6 6L8 22ZM6 12l3 3m0-6 2 2m1-5 3 3",
};

function Icon({ name, className = "size-5" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

export function Hero() {
  const startingPrice = getCalculatorFenceTypesSortedByPrice()[0]?.pricePerMeter15;
  const action = "inline-flex min-h-13 items-center justify-center gap-2 rounded-xl px-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text xl:px-5";

  return (
    <section aria-labelledby="home-title" className="bg-surface">
      <div className={`${SECTION_CONTAINER} grid gap-y-4 py-5 sm:gap-y-6 sm:py-8 lg:grid-cols-2 lg:items-center lg:gap-x-9 lg:gap-y-7 lg:py-12 xl:gap-x-14`}>
        <div className="lg:self-end">
          <p className="flex items-center gap-1.5 text-[clamp(0.75rem,3.65vw,1rem)] font-medium leading-snug text-[#526059]">
            <Icon name="pin" className="size-4 text-accent-text sm:size-5" />
            {CITIES.join(", ")}
          </p>
          <h1 id="home-title" className="mt-2 text-[clamp(1.875rem,9.65vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.045em] text-[#12271b] lg:mt-4 lg:text-[clamp(2.85rem,4.5vw,3.75rem)]">
            Заборы под ключ
          </h1>
          {startingPrice != null && (
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm text-[#526059] max-[359px]:text-xs lg:mt-3 lg:gap-x-3 lg:text-base">
              <strong className="text-[clamp(1.125rem,5.25vw,1.5rem)] leading-tight tracking-tight text-accent-text lg:text-[1.875rem]">
                от {formatPrice(startingPrice)}/м
              </strong>
              с материалом и монтажом
            </p>
          )}
          <p className="mt-4 hidden max-w-[32rem] text-lg leading-relaxed text-[#526059] lg:block">
            Подберём материал, привезём образцы на замер и согласуем полную стоимость до начала работ.
          </p>
        </div>

        <Link href={WORKS_ALL_HREF} aria-label="Посмотреть наши работы"
          className="group relative block aspect-[1.89] overflow-hidden rounded-2xl bg-green-light sm:aspect-[2.25] lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:aspect-auto lg:min-h-[390px] lg:self-stretch lg:rounded-3xl xl:min-h-[418px]">
          <Image
            src={WORK_IMAGES.metallSvyazist}
            alt={WORK_IMAGE_ALTS.metallSvyazist}
            fill
            preload
            sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 48vw, 590px"
            className="object-cover object-[center_57%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
          />
          <span className="absolute right-3 bottom-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white/95 px-4 text-sm font-semibold text-[#152e1e] shadow-sm group-hover:bg-white lg:right-5 lg:bottom-5 lg:min-h-11">
            <Icon name="gallery" className="size-[18px]" />
            Наши работы
          </span>
        </Link>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[auto_auto] lg:justify-start">
          <a href="#calculator" className={`${action} bg-[#11783f] text-white hover:bg-[#0b6333]`}>
            <Icon name="calculator" />
            Рассчитать стоимость
          </a>
          <a href="/konstruktor" className={`${action} border border-[#a2c7ac] bg-white text-[#116a38] hover:bg-green-background`}>
            <Icon name="camera" />
            <span>Примерить <span className="lg:max-xl:hidden">забор </span>на фото</span>
          </a>
        </div>

        <ul className="grid grid-cols-3 divide-x divide-[#e0e8e2] py-1 lg:self-start lg:border-t lg:border-[#e0e8e2] lg:pt-5">
          {HERO_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex flex-col items-center justify-center gap-1.5 text-center text-[clamp(0.75rem,3.35vw,0.9375rem)] font-medium leading-tight text-[#34443b] xl:flex-row xl:gap-3 xl:text-left">
              <Icon name={benefit} className="size-6 text-accent-text xl:size-7" />
              <span className="max-w-[8em] text-balance">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
