import { lineLabel } from "@/lib/pricing/fence-price-labels";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCtaSection } from "@/components/cta/FinalCtaSection";
import { formatPrice } from "@/lib/calculator/format";
import {
  GATE_AUTOMATION_NICE_PRICE as motor,
  SLIDING_GATE_CALCULATOR_SURCHARGE as slidingExtra,
  SLIDING_GATE_STANDALONE_FROM as sliding,
  SWING_GATE_CALCULATOR_SURCHARGE as swingExtra,
  SWING_GATE_STANDALONE_FROM as swing,
} from "@/lib/calculator/prices";
import { SERVICE_IMAGES, SERVICE_IMAGE_ALTS } from "@/lib/services/assets";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Распашные или откатные ворота в Архангельске — цены и выбор",
  description: "Сравните ворота шириной 4 м отдельно и вместе с забором. Смета на 30 м профнастила, доплата за автоматику Nice и список замеров для въезда.",
  path: "/sovety/vybor-vorot",
  image: SERVICE_IMAGES.otkatnyeVorota,
});

const options = [
  {
    title: "Распашные", price: swing, key: "raspashnyeVorota", link: "/vorota/raspashnye",
    text: "Две створки занимают место перед проёмом или во дворе. Если машина стоит рядом со въездом, проверьте, останется ли место для полного открывания. Зимой придётся расчищать снег по всей дуге движения.",
    work: "/raboty/kombinirovannyy-zabor-snt-pomorochka", place: "СНТ «Поморочка»",
  },
  {
    title: "Откатные", price: sliding, key: "otkatnyeVorota", link: "/vorota/otkatnye",
    text: "Полотно уходит вдоль забора. Въезд остаётся свободным, но сбоку нужен прямой участок для створки и противовеса. Измерьте расстояние до угла, дерева или калитки. Одной ширины проёма для расчёта места недостаточно.",
    work: "/raboty/metalloshtaketnik-shahmatka-snt-dvina", place: "СНТ «Двина»",
  },
] as const;

export default function GateGuide() {
  const line = (extra = 0) => lineLabel("profnastil", 1.8, 30, extra);
  return <>
    <Header />
    <main>
      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/#additional-services" className="font-semibold text-accent-text">← Услуги</Link>
        <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">Распашные или откатные ворота для частного дома в Архангельске</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">Для въезда шириной 4 м разница между двумя вариантами без автоматики составляет {formatPrice(sliding-swing)} по стартовым ценам. Чтобы понять, стоит ли доплачивать, посмотрите, где будет стоять машина, пока ворота открываются.</p>
        <div className="my-7 grid gap-6 sm:grid-cols-2">
          {options.map(o=><section key={o.key}>
            <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
              <Image fill sizes="(max-width: 640px) 96vw, 480px" className="object-cover" src={SERVICE_IMAGES[o.key]} alt={SERVICE_IMAGE_ALTS[o.key]} />
            </div>
            <h2 className="mt-4 text-xl font-bold">{o.title} · от {formatPrice(o.price)}</h2>
            <p className="mt-2 leading-relaxed">{o.text}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-accent-text">
              <Link href={o.link}>Комплектация →</Link><Link href={o.work}>Фото · {o.place} →</Link>
            </div>
          </section>)}
        </div>
        <section id="comparison" className="scroll-mt-24 rounded-2xl bg-[#edf5ee] p-4 sm:p-7">
          <h2 className="text-2xl font-bold tracking-tight">Цена ворот отдельно и вместе с забором</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">В левом столбце указана цена отдельного заказа ворот с монтажом. Справа — весь фасад длиной 30 м из профнастила высотой 1,8 м вместе с воротами. Проём 4 м уже входит в эти 30 м.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {([
              ["Распашные",swing,swingExtra],
              ["Откатные без привода",sliding,slidingExtra],
              ["Откатные с Nice",sliding+motor,slidingExtra+motor],
            ] as const).map(([name,alone,extra])=>
              <div key={name} className="rounded-xl bg-white p-4">
                <h3 className="font-bold">{name}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div><dt>Ворота</dt><dd className="font-semibold">от {formatPrice(alone)}</dd></div>
                  <div><dt>Весь фасад</dt><dd className="font-bold text-accent-text">{line(extra)}</dd></div>
                </dl>
              </div>)}
          </div>
          <p className="mt-4 leading-relaxed">Калькулятор берёт {line()} за всю линию и прибавляет {formatPrice(swingExtra)} за распашные ворота или {formatPrice(slidingExtra)} за откатные. Привод Nice добавляет {formatPrice(motor)}. Калитка и дополнительные работы в пример не входят.</p>
          <Link href="/zabory/profnastil#calculator" className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-[#11683b] px-4 py-2 font-semibold text-white">Рассчитать свою длину с воротами →</Link>
        </section>
        <h2 className="mt-8 text-2xl font-bold tracking-tight">Сколько стоят откатные ворота с автоматикой</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">Для отдельного заказа ворот шириной 4 м берём от {formatPrice(sliding)} за изготовление и монтаж. С приводом Nice за {formatPrice(motor)} получается от {formatPrice(sliding+motor)}. Если уже стоят ворота и нужен только привод, этот пример не подходит. Сначала нужно проверить, как двигается створка и какой комплект совместим с конструкцией.</p>
        <p className="mt-3 max-w-3xl leading-relaxed">До заказа уточните, кто подведёт питание к месту установки, сколько пультов входит в комплект и какие устройства безопасности предусмотрены. Попросите показать, как вручную открыть ворота при отключении электричества.</p>
        <div className="mt-4 flex flex-wrap gap-4 font-semibold text-accent-text">
          <Link href="/vorota/otkatnye#gate-price">Рассчитать откатные ворота с приводом →</Link>
          <Link href="/vorota/raspashnye#gate-price">Рассчитать распашные ворота →</Link>
          <Link href="/sovety">Все советы и расчёты →</Link>
        </div>
        <h2 className="mt-8 text-2xl font-bold tracking-tight">Что показать замерщику</h2>
        <ol className="mt-3 max-w-3xl list-decimal space-y-3 pl-5 leading-relaxed">
          <li>Сфотографируйте въезд с дороги и из двора. Отметьте парковку, дорожку к дому и место для калитки.</li>
          <li>Если уже есть столбы, измерьте расстояние между внутренними гранями. Для нового забора отметьте предполагаемые края проёма.</li>
          <li>Измерьте свободное место вдоль забора в обе стороны. Покажите перепад высоты и место, куда зимой сдвигаете снег.</li>
        </ol>
        <p className="mt-4">Если забор ещё выбираете, <Link className="font-semibold text-accent-text underline" href="/sovety/zabor-dlya-dachi">сравните сплошной фасад и ограждение из сетки</Link>.</p>
      </article>
      <div id="request" className="scroll-mt-20">
        <FinalCtaSection label="Бесплатный замер" title="Какие ворота подойдут для вашего въезда?" description="Проверим место для открывания и рассчитаем варианты с учётом ширины проёма и заполнения." submitLabel="Записаться на замер" />
      </div>
    </main>
    <Footer />
  </>;
}
