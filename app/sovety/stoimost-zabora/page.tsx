import { lineLabel, meterLabel } from "@/lib/pricing/fence-price-labels";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { formatPrice } from "@/lib/calculator/format";
import { SWING_GATE_CALCULATOR_SURCHARGE } from "@/lib/calculator/prices";
import { createPageMetadata } from "@/lib/seo/metadata";
import { PlotEstimate } from "./PlotEstimate";

export const metadata = createPageMetadata({
  title: "Сколько стоит забор на 6, 8, 10 и 12 соток в Архангельске",
  description: "Посчитайте длину забора по сторонам участка и сравните цены шести материалов с монтажом. Пример сметы на 50 м профнастила с распашными воротами.",
  path: "/sovety/stoimost-zabora",
});

export default function Guide() {
  const estimate = (meters: number, extra = 0) => lineLabel("profnastil", 1.8, meters, extra);
  const examples = [[20,30],[15,40],[20,40],[25,40],[30,40]];
  return <>
    <Header />
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-14">
      <Link href="/sovety" className="font-semibold text-accent-text">← Советы и расчёты</Link>
      <h1 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
        Сколько стоит забор на 6, 8, 10 и 12 соток в Архангельске
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed">
        Два участка по шесть соток могут отличаться по цене ограждения на {estimate(10)}.
        У прямоугольника 20 × 30 м периметр 100 м, а у вытянутого участка 15 × 40 м — уже 110 м.
        Разница в десять метров особенно заметна, если ставить сплошной забор по всему периметру.
      </p>
      <h2 className="mt-8 text-2xl font-bold">Примеры для профнастила высотой 1,8 м</h2>
      <p className="mt-2">Для каждой строки сложили длину и ширину участка, умножили на два и на цену метра ({meterLabel("profnastil", 1.8)}). Считаем все четыре стороны без ворот и калитки.</p>
      <div className="mt-4 divide-y divide-border rounded-xl border border-border bg-white px-4">
        {examples.map(([w,h]) => (
          <div key={w+"x"+h} className="flex flex-wrap items-center justify-between gap-2 py-3">
            <span><strong>{w*h/100} соток</strong> · {w} × {h} м · {2*(w+h)} м забора</span>
            <strong className="text-accent-text">{estimate(2*(w+h))}</strong>
          </div>
        ))}
      </div>
      <p className="mt-4 max-w-3xl leading-relaxed">У участка в 12 соток размером 30 × 40 м одна сторона длиной 40 м уже может быть закрыта соседским забором. Тогда останется 100 м. По стоимости это столько же, сколько все четыре стороны участка 20 × 30 м.</p>
      <PlotEstimate />
      <h2 className="text-2xl font-bold">Если нужно огородить только две стороны</h2>
      <p className="mt-3 leading-relaxed">Допустим, на участке 20 × 30 м забор уже есть сзади и слева.
        Остаются фасад и правая сторона, всего 50 м. На профнастил высотой 1,8 м с установкой
        закладываем {estimate(50)}. Распашные ворота шириной 4 м в составе забора
        добавят {formatPrice(SWING_GATE_CALCULATOR_SURCHARGE)}. Итого ориентировочно {estimate(50, SWING_GATE_CALCULATOR_SURCHARGE)}.</p>
      <p className="mt-3 leading-relaxed">Калькулятор считает всю линию с проёмом и прибавляет разницу за ворота.
        Вычитать четыре метра вручную не нужно. Калитку, покрытие с двух сторон и подготовку участка в этом примере не учитывали.</p>
      <p className="mt-3 leading-relaxed">В <Link className="text-accent-text underline" href="/raboty/kombinirovannyy-zabor-snt-pomorochka">СНТ «Поморочка»</Link> мы сочетали профлист со штакетником.
        Если хотите такой вариант, замерьте фасад и боковые стороны отдельно. Для каждой части можно подобрать свой материал.</p>
      <div className="mt-6 flex flex-wrap gap-4 font-semibold text-accent-text">
        <Link href="/sovety/zabor-dlya-dachi#compare">Посчитать профлист и сетку на одном участке →</Link>
        <Link href="/sovety/vybor-vorot">Сравнить цены на ворота →</Link>
        <Link href="/sovety/cena-profnastila">Смета с воротами и отделкой →</Link>
        <Link href="/zabory/profnastil">Цены на профнастил →</Link>
        <a href="/konstruktor">Примерить забор на фото →</a>
        <Link href="/kontakty">Записаться на замер →</Link>
      </div>
    </main>
    <Footer />
  </>;
}
