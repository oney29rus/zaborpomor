import { getMeterRange, lineRange, addRanges } from "@/lib/calculator/prices";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { formatPrice, formatRange } from "@/lib/calculator/format";
import { FENCE_HEIGHTS, getPricePerMeter } from "@/lib/calculator/prices";
import { createPageMetadata } from "@/lib/seo/metadata";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";
import { CompareFence } from "./CompareFence";

export const metadata = createPageMetadata({
  title: "Забор для дачи в Архангельске — цены с установкой и сравнение",
  description: "Сколько стоит глухой забор из профлиста и как меняется смета, если часть участка огородить сеткой. Сравните три варианта на своей длине.",
  path: "/sovety/zabor-dlya-dachi",
  image: WORK_IMAGES.profnastilSntSever,
});

const examples = [
  ["profnastilSntSever", "profnastil-snt-sever", "Глухой забор", "СНТ «Север» · 30 м", "Графитовый профлист закрывает двор от прохожих. На столбах — имитация кирпичной кладки. Декор считаем отдельно."],
  ["setkaOcink", "setka-ocink", "Свет для грядок", "Заостровье · 50 м", "Через сварную сетку видно соседний участок. Она подойдёт вдоль огорода, где сплошной лист создавал бы тень."],
  ["profnastilSntPomorochka", "kombinirovannyy-zabor-snt-pomorochka", "Два материала", "СНТ «Поморочка» · 25 м", "Здесь соединили профлист и металлический штакетник. Так можно закрыть часть двора и оставить просветы у въезда."],
] as const;

export default function Dacha() {
  const solid = getMeterRange("profnastil", 1.8);
  const mixed = addRanges(lineRange(solid, 20), lineRange(getMeterRange("svarka-setka", 1.8), 80));
  const sheet = getPricePerMeter("profnastil",1.8);
  const mesh = getPricePerMeter("svarka-setka",1.8);
  return <>
    <Header />
    <main className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-12">
      <Link href="/#prices" className="font-semibold text-accent-text">← Цены на заборы</Link>
      <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">Какой забор выбрать для дачи в Архангельске и области</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed">На участке 20 × 30 м можно закрыть от дороги только фасад. При высоте 1,8 м 20 м профлиста и 80 м сварной сетки обойдутся в <strong>{formatRange(mixed)}</strong> с монтажом. Глухой забор по всем четырём сторонам — <strong>{formatRange(lineRange(solid, 100))}</strong>. Обе суммы без ворот и калитки.</p>
      <a className="mt-5 inline-flex min-h-12 items-center rounded-xl bg-[#11683b] px-5 font-semibold text-white" href="#compare">Сравнить на своих размерах ↓</a>
      <div className="mt-7 grid gap-5 sm:grid-cols-3">
        {examples.map(([image,slug,title,where,info])=>
          <Link href={`/raboty/${slug}`} key={slug} className="group">
            <div className="relative aspect-[2/1] overflow-hidden rounded-2xl sm:aspect-[1.55]">
              <Image fill alt={WORK_IMAGE_ALTS[image]} src={WORK_IMAGES[image]} sizes="(max-width: 640px) 96vw, 360px" className="object-cover" />
            </div>
            <p className="mt-3 text-sm font-medium text-accent-text">{where} →</p>
            <h2 className="mt-1 text-xl font-bold group-hover:underline">{title}</h2>
            <p className="mt-1 leading-relaxed text-[#45544c]">{info}</p>
          </Link>)}
      </div>
      <CompareFence />
      <div className="max-w-3xl space-y-4 leading-relaxed">
        <h2 className="text-2xl font-bold tracking-tight">Сколько стоит поставить глухой забор длиной 50 м</h2>
        <p>Предположим, нужно закрыть две стороны дачи, по 20 и 30 м. Вот как высота влияет на цену профнастила со столбами, лагами, крепежом и монтажом.</p>
        <table className="w-full text-left text-[clamp(0.6875rem,3.25vw,0.875rem)] sm:text-base">
          <thead><tr><th className="py-2">Высота</th><th>За метр</th><th className="text-right">За 50 м</th></tr></thead>
          <tbody>{FENCE_HEIGHTS.map(h=>{
            const rate=getMeterRange("profnastil",h);
            return <tr key={h} className="border-t border-border"><th className="py-3 font-medium">{h.toFixed(1).replace(".",",")} м</th><td>{formatRange(rate)}</td><td className="text-right font-semibold">{formatRange(lineRange(rate, 50))}</td></tr>;
          })}</tbody>
        </table>
        <p>На 50 м переход с 1,5 на 1,8 м добавляет {formatPrice(50*(sheet-getPricePerMeter("profnastil",1.5)))}. Если дорога выше участка, перед заказом посмотрите со стороны дороги, какую часть двора закроет верхняя кромка. На замере учтём перепад высоты.</p>
        <h2 className="pt-3 text-2xl font-bold tracking-tight">На чём можно сэкономить при установке забора</h2>
        <p>Сначала отметьте на плане места, где действительно нужен сплошной экран. Допустим, от соседей нужно закрыть только 10 м возле беседки. Если из 30 м боковой стороны остальные 20 м занять сварной сеткой, при высоте 1,8 м по базовому тарифу вы сэкономите {formatPrice(20*(sheet-mesh))} по сравнению со сплошным профлистом на всей стороне.</p>
        <p>Затем попросите отдельно указать стоимость декора и окраски. Если за задней стороной забора живая изгородь, двустороннее покрытие там может оказаться лишним. Проверьте вид из окон и от беседки до заказа.</p>
        <p>Сечение опор и число лаг оставьте на обсуждение со специалистом. Чтобы увидеть, за счёт чего меняется сумма, <Link href="/sovety/sravnenie-smet" className="font-semibold text-accent-text underline">сопоставьте две сметы по составу работ</Link>.</p>
        <h2 className="pt-3 text-2xl font-bold tracking-tight">Что измерить до звонка</h2>
        <p>Запишите длину вдоль дороги, затем боковые и заднюю стороны. Пропустите готовое ограждение. На угловом участке сложите оба отрезка вдоль улиц, если хотите закрыть их профлистом. Отдельно отметьте въезд и калитку.</p>
        <p>Для примера с фасадом 20 м можно добавить ещё 10 м сплошного забора вдоль террасы. Заменив там сварную сетку профлистом, по базовому тарифу вы прибавите к смете {formatPrice(10*(sheet-mesh))} при высоте 1,8 м. Общая длина останется прежней.</p>
        <nav aria-label="Другие расчёты" className="grid gap-3 pt-2 font-semibold text-accent-text">
          <Link href="/sovety">Все советы и расчёты →</Link>
          <Link href="/sovety/profnastil-ili-evroshtaketnik">Сравнить профлист и евроштакетник →</Link>
          <Link href="/sovety/stoimost-zabora">Посчитать периметр по сторонам участка →</Link>
          <Link href="/zabory/profnastil#calculator">Добавить ворота и покрытие к профнастилу →</Link>
          <Link href="/sovety/vybor-vorot">Сравнить распашные и откатные ворота →</Link>
          <a href="/konstruktor">Примерить забор на фото участка →</a>
        </nav>
      </div>
    </main>
    <Footer />
  </>;
}
