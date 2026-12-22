import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { toAbsoluteUrl } from "@/lib/urls";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";

export const guides = {
  sheet: {
    slug: "cena-profnastila", image: "profnastilSntSever",
    title: "Сколько стоит забор из профнастила на 30, 50 и 100 м",
    description: "Смета на профлист с установкой в Архангельске. Сравните три высоты, доплаты за окраску и верхнюю планку, добавьте ворота на своей длине.",
    label: "Цена профнастила",
  },
  plot: {
    slug: "stoimost-zabora", image: "threeDBerezka",
    title: "Сколько стоит огородить 6, 8, 10 или 12 соток",
    description: "Выберите размеры участка и исключите стороны, где уже стоит забор. Сравните шесть материалов на оставшейся длине.",
    label: "Размеры участка",
  },
  offers: {
    slug: "sravnenie-smet", image: "profnastilShirsha",
    title: "Почему забор стоит 2 900 или 3 600 ₽ за метр",
    description: "Сравните две сметы на забор с учётом доставки, ворот и дополнительных работ. Проверьте, какие материалы и услуги входят в цену за метр.",
    label: "Сравнение смет",
  },
  materials: {
    slug: "profnastil-ili-evroshtaketnik", image: "profnastilSntPomorochka",
    title: "Профнастил или евроштакетник — что выгоднее",
    description: "Сравните стоимость профлиста и металлического штакетника на одной длине. Посмотрите, как зазор, число рядов и окраска меняют итог и вид со двора.",
    label: "Выбор материала",
  },
  gates: {
    slug: "vybor-vorot", image: "metallSntDvina",
    title: "Распашные или откатные ворота с автоматикой",
    description: "Сколько стоят ворота шириной 4 м отдельно и вместе с забором. Что измерить у въезда до заказа привода.",
    label: "Въезд на участок",
  },
  ground: {
    slug: "zabor-na-vlazhnom-grunte", image: "threeDKatuninec",
    title: "Как выбрать забор для влажного грунта в Архангельской области",
    description: "Весной у забора стоит вода или перекашивает калитку? Узнайте, что сфотографировать, как сравнить варианты опор и какие вопросы задать до монтажа.",
    label: "Грунт и опоры",
  },
  dacha: {
    slug: "zabor-dlya-dachi", image: "setkaOcink",
    title: "На чём сэкономить при установке забора для дачи",
    description: "Сколько денег останется, если закрыть профлистом только фасад, а вдоль грядок поставить сетку. Три варианта на ваших размерах.",
    label: "Экономия",
  },
} as const;

type Key = keyof typeof guides;
export function guideMetadata(key: Key) {
  const guide = guides[key];
  return createPageMetadata({
    title: guide.title, description: guide.description,
    path: "/sovety/" + guide.slug, image: WORK_IMAGES[guide.image],
  });
}

export function GuideCard({ name }: { name: Key }) {
  const g = guides[name];
  return <Link href={"/sovety/" + g.slug} className="group overflow-hidden rounded-2xl border border-border bg-white">
    <div className="relative aspect-[2.35]">
      <Image fill sizes="(max-width: 639px) 95vw, (max-width: 1023px) 48vw, 375px"
        src={WORK_IMAGES[g.image]} alt={WORK_IMAGE_ALTS[g.image]} className="object-cover" />
    </div>
    <div className="p-4 sm:p-5">
      <p className="text-sm font-semibold text-accent-text">{g.label} →</p>
      <h2 className="mt-2 text-xl font-bold leading-tight tracking-tight text-balance group-hover:underline">{g.title}</h2>
      <p className="mt-2 leading-relaxed text-[#45544c]">{g.description}</p>
    </div>
  </Link>;
}

export function Guide({ name, intro, children, related }: {
  name: Key; intro: ReactNode; children: ReactNode; related: Key[];
}) {
  const g = guides[name];
  const path = "/sovety/" + g.slug;
  const items = [
    { label: "Главная", href: "/" },
    { label: "Советы и расчёты", href: "/sovety" },
    { label: g.label, href: path },
  ];
  return <>
    <Header />
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-7 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(items.map(i => ({name: i.label, path: i.href})))} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article",
        headline: g.title, description: g.description, mainEntityOfPage: toAbsoluteUrl(path),
        image: toAbsoluteUrl(WORK_IMAGES[g.image]), inLanguage: "ru",
        author: { "@type": "Organization", name: "Заборы Поморья", url: toAbsoluteUrl("/") },
      }} />
      <Breadcrumbs items={items} />
      <article>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">{g.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{intro}</p>
        {children}
      </article>
      <nav aria-label="Полезные расчёты" className="mt-10 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
        {related.map(k => <GuideCard name={k} key={k} />)}
      </nav>
      <Link href="/sovety" className="mt-5 inline-flex min-h-11 items-center font-semibold text-accent-text">Все советы и расчёты →</Link>
    </main>
    <Footer />
  </>;
}

export function Topic({ title, children }: { title: string; children: ReactNode }) {
  return <section className="mt-8 max-w-3xl space-y-3 leading-relaxed [&_a]:font-semibold [&_a]:text-accent-text [&_a]:underline">
    <h2 className="text-2xl font-bold leading-tight tracking-tight">{title}</h2>
    {children}
  </section>;
}
