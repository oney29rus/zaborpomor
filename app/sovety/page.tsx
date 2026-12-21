import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { createPageMetadata } from "@/lib/seo/metadata";
import { GuideCard, guides } from "./Guide";

export const metadata = createPageMetadata({
  title: "Советы и расчёты для выбора забора в Архангельске",
  description: "Сравните сметы, материалы, варианты ворот и стоимость забора на участке от 6 до 12 соток. Примеры с фотографиями работ в Архангельской области.",
  path: "/sovety",
});

export default function Guides() {
  return <>
    <Header />
    <main className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-12">
      <Link href="/" className="font-semibold text-accent-text">← Заборы Поморья</Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Советы и расчёты</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed">Планируете забор в Архангельске или области? Сравните материалы на своей длине или проверьте готовую смету.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(guides) as (keyof typeof guides)[]).map(k => <GuideCard key={k} name={k} />)}
      </div>
    </main>
    <Footer />
  </>;
}
