import Image from "next/image";
import Link from "next/link";
import { CalculatorWidget } from "@/components/calculator/CalculatorWidget";
import { getFencePageCalculatorConfig } from "@/lib/calculator/config";
import { formatHeightValue, formatPrice } from "@/lib/calculator/format";
import {
  FENCE_HEIGHTS, getPricePerMeter, SWING_GATE_CALCULATOR_SURCHARGE as swing,
  PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER as paint, PROFNASTIL_P_PLANK_SURCHARGE_PER_METER as trim,
} from "@/lib/calculator/prices";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";
import { Guide, Topic, guideMetadata } from "../Guide";

export const metadata = guideMetadata("sheet");

export default function Sheet() {
  const base = 30 * getPricePerMeter("profnastil", 1.8);
  return <Guide name="sheet" related={["offers", "materials"]} intro={<>
    В Архангельске 30 м профнастила высотой 1,8 м с материалами и установкой стоят от <strong>{formatPrice(base)}</strong>.
    С распашными воротами шириной 4 м на этой же линии — от <strong>{formatPrice(base + swing)}</strong>.
    Калитка, демонтаж и подготовка участка в пример не входят.
  </>}>
    <a className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-[#11683b] px-5 font-semibold text-white" href="#calculator">Рассчитать свою длину ↓</a>
    <h2 className="mt-8 text-2xl font-bold">Цена под ключ без ворот</h2>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">
      {FENCE_HEIGHTS.map(h => {
        const rate = getPricePerMeter("profnastil", h);
        return <section key={h} className="rounded-2xl border border-border bg-white p-4">
          <h3 className="flex flex-wrap justify-between gap-2 font-semibold"><span>Высота {formatHeightValue(h)} м</span><span className="text-accent-text">от {formatPrice(rate)}/м</span></h3>
          <dl className="mt-2 divide-y divide-border">
            {[30,50,100].map(n => <div className="flex flex-wrap justify-between gap-1 py-2" key={n}>
              <dt>{n} м</dt><dd className="font-semibold">от {formatPrice(rate*n)}</dd>
            </div>)}
          </dl>
        </section>;
      })}
    </div>
    <Topic title="Что входит в стоимость метра">
      <p>В базовом расчёте учтены профлист С8, столбы, лаги, крепёж, изготовление каркаса и монтаж. На <Link href="/zabory/profnastil">странице профнастила</Link> можно посмотреть размеры элементов каркаса. Конструкцию уточняем на замере.</p>
      <p>Сравните расположение двух сторон листа. Если во двор выходит обратная сторона и её видно с террасы, стоит посмотреть образец с двусторонним покрытием. На 30 м это добавит {formatPrice(30*paint)}. Планка по верхнему краю добавит ещё {formatPrice(30*trim)}.</p>
    </Topic>
    <figure className="mt-5 max-w-3xl">
      <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
        <Image fill className="object-cover" sizes="(max-width: 800px) 94vw, 768px" src={WORK_IMAGES.profnastilSntSever} alt={WORK_IMAGE_ALTS.profnastilSntSever} />
      </div>
      <figcaption className="mt-2 text-sm leading-relaxed text-muted"><Link href="/raboty/profnastil-snt-sever" className="font-semibold text-accent-text">СНТ «Север», Северодвинск →</Link> На объекте установили 30 м графитового профлиста за два дня. На фото видна имитация кирпичных столбов. В таблице выше приведены текущие цены без такого декора.</figcaption>
    </figure>
    <Topic title="Как учесть въезд на фасаде длиной 30 м">
      <p>Если от угла до угла 30 м и внутри линии будет проём 4 м, введите 30 м и выберите ворота. Калькулятор прибавит {formatPrice(swing)} за распашной вариант. Цена отдельного заказа ворот считается иначе.</p>
      <p>С двумя вариантами отделки и распашными воротами получится от <strong>{formatPrice(base+30*(paint+trim)+swing)}</strong>. Для расчёта ниже мы оставили только ворота. Опции отделки можно включать по одной и сразу видеть разницу.</p>
    </Topic>
    <section id="calculator" className="mt-7 scroll-mt-24 rounded-2xl bg-[#edf6ef] px-3 py-5 sm:p-6">
      <h2 className="mb-4 text-2xl font-bold">Рассчитайте забор из профлиста</h2>
      <CalculatorWidget config={getFencePageCalculatorConfig("profnastil")} initialParams={{length:30, height:1.8, gateType:"swing"}} />
    </section>
  </Guide>;
}
