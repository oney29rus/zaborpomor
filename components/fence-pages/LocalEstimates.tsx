import Link from "next/link";
import { formatPrice } from "@/lib/calculator/format";
import { PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER, PROFNASTIL_P_PLANK_SURCHARGE_PER_METER, getPricePerMeter, METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER, SLIDING_GATE_CALCULATOR_SURCHARGE } from "@/lib/calculator/prices";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import { normalizeInternalPath } from "@/lib/urls";
import type { FenceTypeId } from "@/lib/calculator/types";

type Example = {
  title: string;
  intro: string;
  length: number;
  height: 1.5 | 1.8;
  rows: [string, FenceTypeId, number?][];
  note: string;
  link: string;
  action: string;
};

const examples: Record<string, Example> = {
  "/severodvinsk/zabory/profnastil": {
    title: "Профлист на 30 м в Северодвинске",
    intro: "В СНТ «Север» мы поставили 30 м графитового профлиста высотой 1,8 м. На такой же длине сравним стоимость базового варианта, окраски с обеих сторон и верхней планки.",
    length: 30, height: 1.8,
    rows: [
      ["Базовый вариант", "profnastil"],
      ["Двусторонняя окраска", "profnastil", 30 * PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER],
      ["Двусторонняя окраска и П-планка", "profnastil", 30 * (PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER + PROFNASTIL_P_PLANK_SURCHARGE_PER_METER)],
    ],
    note: "Если во двор выходит обратная сторона листа, сравните образцы с односторонним и двусторонним покрытием. П-планка закрывает верхнюю кромку. Ворота и декоративная имитация кирпичных столбов с фото в примеры не входят.",
    link: "/raboty/profnastil-snt-sever", action: "Посмотреть графитовый забор в СНТ «Север»",
  },
  "/severodvinsk/zabory/metalloshtaketnik": {
    title: "Сколько стоят 42 м штакетника с воротами",
    intro: "В СНТ «Двина» мы поставили 42 м шахматки с откатными воротами. Возьмём такую же длину линии и сравним три варианта при высоте 1,8 м.",
    length: 42, height: 1.8,
    rows: [
      ["Один ряд, зазор 4 см", "metalloshtaketnik"],
      ["Шахматка без ворот", "shtaketnik-shahmatka"],
      ["Шахматка с откатными воротами", "shtaketnik-shahmatka", SLIDING_GATE_CALCULATOR_SURCHARGE],
    ],
    note: `В последнем варианте к цене линии прибавили ${formatPrice(SLIDING_GATE_CALCULATOR_SURCHARGE)} за ворота шириной 4 м без автоматики. Для отдельного заказа ворот действует другая цена.`,
    link: "/severodvinsk/vorota/otkatnye", action: "Откатные ворота в Северодвинске",
  },
  "/novodvinsk/zabory/metalloshtaketnik": {
    title: "Как зазор меняет цену 30 м забора",
    intro: "В СНТ «Автомобилист» мы установили 30 м графитового штакетника высотой 1,8 м. Сравните три способа заполнения для такой же длины без ворот.",
    length: 30, height: 1.8,
    rows: [
      ["Один ряд, зазор 4 см", "metalloshtaketnik"],
      ["Один ряд, зазор 2 см", "metalloshtaketnik", 30 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER],
      ["Шахматка в два ряда", "shtaketnik-shahmatka"],
    ],
    note: `При зазоре 2 см планок нужно больше. Доплата за 30 м составит ${formatPrice(30 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER)}. У шахматки планки второго ряда перекрывают просветы первого.`,
    link: "/raboty/metalloshtaketnik-shahmatka-snt-nadezhda", action: "Посмотреть шахматку в СНТ «Надежда»",
  },
  "/zabory/svarnaya-setka": {
    title: "Какую сетку выбрать на 50 м",
    intro: "В Заостровье мы за два дня установили 50 м оцинкованной сетки высотой 1,5 м. Вот сколько при таких размерах стоят разные варианты ограждения без ворот.",
    length: 50, height: 1.5,
    rows: [
      ["Оцинкованная сетка", "svarka-setka"],
      ["Сетка с покрытием ПВХ", "svarka-setka-pvh"],
      ["Секции 3D", "3d-setka"],
    ],
    note: "Оцинкованная сетка подойдёт, если важно сохранить свет и сократить расходы. Для цветного ограждения сравните полимерное покрытие и готовые панели 3D с рёбрами жёсткости.",
    link: "/raboty/setka-ocink", action: "Посмотреть ограждение в Заостровье",
  },
};

export function LocalEstimates({ path }: { path: string }) {
  const example = examples[normalizeInternalPath(path)];
  if (!example) return null;
  return (
    <section className="bg-[#eff6ef] py-8 sm:py-12">
      <div className={SECTION_CONTAINER}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{example.title}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed">{example.intro}</p>
        <dl className="mt-5 grid gap-2 sm:grid-cols-3 sm:gap-4">
          {example.rows.map(([label, id, extra = 0]) => (
            <div key={id + label} className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8de] bg-white p-4 sm:flex-col sm:items-start">
              <dt className="text-sm font-medium sm:text-base">{label}</dt>
              <dd className="shrink-0 font-bold text-accent-text sm:text-xl">
                от {formatPrice(example.length * getPricePerMeter(id, example.height) + extra)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed">{example.note}</p>
        <p className="mt-1 text-sm text-[#4b5f53]">Пример по текущим тарифам с материалом и монтажом. Стоимость вашего заказа уточним после замера.</p>
        <Link className="mt-4 inline-block font-semibold text-accent-text" href={example.link}>{example.action} →</Link>
      </div>
    </section>
  );
}
