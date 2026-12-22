import { SpotArt, type Illustration } from "@/components/ui/SpotArt";
import type { FencePageWhyPoint } from "@/lib/fence-pages/types";
import {
  SECTION_CONTAINER,
  SECTION_CONTENT_MT,
  FENCE_SECTION_PY,
  SECTION_TITLE,
} from "@/lib/section-styles";

function pointArt(title: string): Illustration | undefined {
  if (/от взглядов|степень закрытости/i.test(title)) return "privacy";
  if (/цвет|зелёный вид/i.test(title)) return "colors";
  if (/фасад|дач|домами/i.test(title)) return "house";
  if (/покрас|покрыти|жёсткость|прочное/i.test(title)) return "shield";
  if (/продува|затеняет|открытым|сплошную стену/i.test(title)) return "wind";
  if (/зазор|заполнение|внешний вид|сторон|лаги|практичный/i.test(title)) return "fence";
  if (/сваях|перепад/i.test(title)) return "soil";
  if (/гаранти/i.test(title)) return "shield";
  if (/производств|изготовлен/i.test(title)) return "factory";
  if (/замер/i.test(title)) return "measure";
  if (/ценов|цена|стоимост/i.test(title)) return "estimate";
  if (/монтаж|бригад|установка/i.test(title)) return "crew";
  if (/грунт|регион/i.test(title)) return "soil";
  if (/объект|ворота/i.test(title)) return "done";
}

type FenceWhyUsSectionProps = {
  title: string;
  points: FencePageWhyPoint[];
  className?: string;
};

export function FenceWhyUsSection({
  title,
  points,
  className = "bg-green-background",
}: FenceWhyUsSectionProps) {
  return (
    <section className={`${className} ${FENCE_SECTION_PY}`}>
      <div className={SECTION_CONTAINER}>
        <h2 className={`max-w-2xl ${SECTION_TITLE.replace("mt-2 ", "")}`}>
          {title}
        </h2>

        <ul
          className={`${SECTION_CONTENT_MT} grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4`}
        >
          {points.map((point) => {
            const icon = pointArt(point.title);
            return (
              <li key={point.title} className="flex items-start gap-3 rounded-2xl border border-[#deebe1] bg-white p-4">
                {icon && <SpotArt name={icon} small />}
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <h3 className="font-bold leading-snug tracking-tight text-[#12271b]">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#485b50]">{point.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
