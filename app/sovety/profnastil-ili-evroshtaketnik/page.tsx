import { getMeterRange, lineRange, addRanges } from "@/lib/calculator/prices";
import Link from "next/link";
import Image from "next/image";
import { formatPrice, formatRange } from "@/lib/calculator/format";
import { getPricePerMeter, PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER as paint } from "@/lib/calculator/prices";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";
import { Guide, Topic, guideMetadata } from "../Guide";
import { MaterialCosts } from "./MaterialCosts";

export const metadata = guideMetadata("materials");

export default function Materials() {
  const solid = (n: number) => lineRange(getMeterRange("profnastil", 1.8), n);
  const slats = (n: number) => lineRange(getMeterRange("metalloshtaketnik", 1.8), n);
  const sheet = getPricePerMeter("profnastil",1.8);
  const picket = getPricePerMeter("metalloshtaketnik",1.8);
  return <Guide name="materials" related={["sheet","dacha"]} intro={<>
    На фасад длиной 30 м при высоте 1,8 м профлист обойдётся в <strong>{formatRange(solid(30))}</strong>, евроштакетник с просветом 4 см — <strong>{formatRange(slats(30))}</strong>. С двусторонней окраской профлиста разница по базовым тарифам составит {formatPrice(30*Math.abs(picket-sheet-paint))}.
  </>}>
    <MaterialCosts />
    <div className="mt-7 grid gap-6 sm:grid-cols-2">
      {([
        ["profnastilShirsha","profnastil-shirsha","Закрыть двор от прохожих","В Ширше поставили двусторонний профлист под дерево. Такой вариант стоит рассмотреть, если окна или терраса выходят прямо на дорогу. Посмотрите из двора, где в течение дня ляжет тень."],
        ["metallSntDvina","metalloshtaketnik-shahmatka-snt-dvina","Оставить просветы между планками","В СНТ «Двина» планки поставили в два ряда. При взгляде прямо второй ряд закрывает промежутки первого. Под углом обзор меняется, поэтому посмотрите образец и сбоку."],
      ] as const).map(([image,slug,title,text])=><section key={slug}>
        <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
          <Image fill className="object-cover" sizes="(max-width: 639px) 94vw, 475px" alt={WORK_IMAGE_ALTS[image]} src={WORK_IMAGES[image]} />
        </div>
        <h2 className="mt-4 text-xl font-bold">{title}</h2>
        <p className="mt-2 leading-relaxed">{text}</p>
        <Link className="mt-2 inline-block font-semibold text-accent-text" href={"/raboty/"+slug}>Фото и размеры объекта →</Link>
      </section>)}
    </div>
    <Topic title="Когда выгодно сочетать два материала">
      <p>Если вдоль дороги стоит дом, а у въезда растут кусты, можно закрыть профлистом 20 м перед окнами, а ещё на 10 м поставить штакетник с зазором 4 см. При высоте 1,8 м такая линия стоит {formatRange(addRanges(solid(20), slats(10)))}. По сравнению с 30 м штакетника экономия по базовым тарифам составит {formatPrice(20*(picket-sheet))} без учёта ворот.</p>
      <p>Посмотрите <Link href="/raboty/kombinirovannyy-zabor-snt-pomorochka">комбинированное ограждение в СНТ «Поморочка»</Link>. Если материал уже выбран, добавьте въезд к расчёту <Link href="/zabory/profnastil#calculator">профнастила</Link> или <Link href="/zabory/metalloshtaketnik#calculator">металлического штакетника</Link>.</p>
    </Topic>
  </Guide>;
}
