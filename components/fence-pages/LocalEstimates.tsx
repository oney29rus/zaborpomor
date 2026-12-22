import { lineLabel } from "@/lib/pricing/fence-price-labels";
import Link from "next/link";
import { getWorkProjectBySlug } from "@/lib/works/projects";
import { MONTAZH_IZ_MATERIALA_HREF, MONTAZH_IZ_MATERIALA_RANGE_LABEL } from "@/lib/services/mount-only";
import { formatPrice } from "@/lib/calculator/format";
import { PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER, PROFNASTIL_P_PLANK_SURCHARGE_PER_METER, METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER, SLIDING_GATE_CALCULATOR_SURCHARGE } from "@/lib/calculator/prices";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import { normalizeInternalPath } from "@/lib/urls";
import type { FenceHeight, FenceTypeId } from "@/lib/calculator/types";

type Example = {
  title: string;
  intro: string;
  length: number;
  height: 1.5 | 1.8;
  rows: [string, FenceTypeId, number?, FenceHeight?][];
  note: string;
  link: string;
  action: string;
  projects?: [string, string][];
};

const examples: Record<string, Example> = {
  "/zabory/metalloshtaketnik": {
    title: "Сколько стоят 20 м евроштакетника с установкой",
    intro: "Возьмём фасад высотой 1,8 м без ворот. Меняем только расстояние между планками и число рядов.",
    length: 20, height: 1.8,
    rows: [
      ["Один ряд, зазор 4 см", "metalloshtaketnik"],
      ["Один ряд, зазор 2 см", "metalloshtaketnik", 20 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER],
      ["Шахматка в два ряда", "shtaketnik-shahmatka"],
    ],
    note: `Чтобы сократить просвет с 4 до 2 см, на такой длине нужно доплатить ${formatPrice(20 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER)}. Если хотите закрыть вид с улицы прямо перед домом, посмотрите шахматку. В ней задний ряд перекрывает просветы переднего.`,
    link: "/raboty/metalloshtaketnik-shahmatka-snt-dvina", action: "Посмотреть шахматку в СНТ «Двина»",
  },
  "/zabory/3d-setka": {
    title: "Как высота 3D-забора влияет на цену за 20 м",
    intro: "В СНТ «Ильма» мы поставили 20 м секций высотой 1,5 м за один день. Сравните три высоты на такой же длине без ворот и калитки.",
    length: 20, height: 1.5,
    rows: [
      ["Высота 1,5 м", "3d-setka"],
      ["Высота 1,8 м", "3d-setka", 0, 1.8],
      ["Высота 2 м", "3d-setka", 0, 2],
    ],
    note: "Цена одной секции не покажет, сколько стоит ограждение целиком. Для сравнения уточните ширину панели, диаметр прутка и покрытие. Проверьте, включены ли столбы, крепёж и монтаж.",
    link: "/raboty/3d-ilma", action: "Посмотреть готовый забор в СНТ «Ильма»",
  },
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
    projects: [
      ["metalloshtaketnik-shahmatka-snt-dvina", "Шахматка с откатными воротами"],
      ["metalloshtaketnik-shahmatka-snt-uyma", "Два ряда планок и откатные ворота, ещё 12 м ограждения"],
    ],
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
    projects: [
      ["metalloshtaketnik-snt-avtomobilist", "Графитовый штакетник высотой 1,8 м"],
      ["metalloshtaketnik-shahmatka-snt-nadezhda", "Шахматка цвета шоколада с откатными воротами"],
    ],
    title: "Как зазор меняет цену 30 м забора",
    intro: "В СНТ «Автомобилист» мы установили 30 м графитового штакетника высотой 1,8 м. Сравните три способа заполнения для такой же длины без ворот.",
    length: 30, height: 1.8,
    rows: [
      ["Один ряд, зазор 4 см", "metalloshtaketnik"],
      ["Один ряд, зазор 2 см", "metalloshtaketnik", 30 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER],
      ["Шахматка в два ряда", "shtaketnik-shahmatka"],
    ],
    note: `При зазоре 2 см планок нужно больше. Доплата за 30 м составит ${formatPrice(30 * METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER)}. У шахматки планки второго ряда перекрывают просветы первого.`,
    link: "/sovety/profnastil-ili-evroshtaketnik#materials", action: "Сравнить с профлистом на своей длине",
  },
  "/zabory/svarnaya-setka": {
    projects: [
      ["setka-ocink", "Оцинкованная сетка высотой 1,5 м"],
      ["setka-pvh-25", "Сетка с ПВХ-покрытием той же высоты"],
      ["3d-ilma", "Жёсткие панели 3D высотой 1,5 м"],
    ],
    title: "Какую сетку выбрать на 50 м",
    intro: "В Заостровье мы за два дня установили 50 м оцинкованной сетки высотой 1,5 м. Вот сколько при таких размерах стоят разные варианты ограждения без ворот.",
    length: 50, height: 1.5,
    rows: [
      ["Оцинкованная сетка", "svarka-setka"],
      ["Сетка с покрытием ПВХ", "svarka-setka-pvh"],
      ["Секции 3D", "3d-setka"],
    ],
    note: "Оцинкованная сетка подойдёт, если важно сохранить свет и сократить расходы. Для цветного ограждения сравните полимерное покрытие и готовые панели 3D с рёбрами жёсткости.",
    link: "/sovety/zabor-dlya-dachi#compare", action: "Рассчитать сетку вдоль участка и сплошной фасад",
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
          {example.rows.map(([label, id, extra = 0, height = example.height]) => (
            <div key={id + label} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dce8de] bg-white p-4 sm:flex-col sm:items-start">
              <dt className="text-sm font-medium sm:text-base">{label}</dt>
              <dd className="shrink-0 font-bold text-accent-text sm:text-xl">
                {lineLabel(id, height, example.length, extra)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed">{example.note}</p>
        <p className="mt-1 text-sm text-[#4b5f53]">Пример по текущим тарифам с материалом и монтажом. Стоимость вашего заказа уточним после замера.</p>
        {["/zabory/metalloshtaketnik", "/zabory/3d-setka"].includes(normalizeInternalPath(path)) && (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed">
            Уже купили материал? <Link className="font-semibold text-accent-text underline" href={MONTAZH_IZ_MATERIALA_HREF}>Только монтаж из вашего материала</Link> — ориентировочно {MONTAZH_IZ_MATERIALA_RANGE_LABEL}. Список работ уточним на замере.
          </p>
        )}
        {example.projects && (
          <div className="mt-6 border-t border-[#d1dfd4] pt-4">
            <h3 className="text-lg font-bold">Рассчитать по примеру из наших работ</h3>
            <p className="mt-1 text-sm leading-relaxed">Выберите объект. В калькуляторе можно изменить длину и комплектацию.</p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              {example.projects.map(([slug, label]) => {
                const project = getWorkProjectBySlug(slug);
                if (!project) return null;
                return <Link key={slug} href={`/raboty/${slug}#project-price`}
                  className="rounded-xl border border-[#dce8de] bg-white p-4 hover:border-accent sm:flex-1">
                  <span className="block text-sm font-semibold text-accent-text">{project.location} · {project.length} м →</span>
                  <span className="mt-1 block text-sm">{label}</span>
                  <span className="mt-1 block text-xs text-muted">Срок на объекте — {project.duration}</span>
                </Link>;
              })}
            </div>
          </div>
        )}
        <Link className="mt-4 inline-block font-semibold text-accent-text" href={example.link}>{example.action} →</Link>
      </div>
    </section>
  );
}
