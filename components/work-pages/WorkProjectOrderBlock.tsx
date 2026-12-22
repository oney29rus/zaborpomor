import Link from "next/link";
import { CalculatorWidget } from "@/components/calculator/CalculatorWidget";
import { getFencePageCalculatorConfig } from "@/lib/calculator/config";
import { getProjectEstimate } from "@/lib/works/project-estimate";
import { formatHeightValue } from "@/lib/calculator/format";
import { getFenceCalculatorHref } from "@/lib/works/fence-routes";
import type { WorkProject } from "@/lib/works/types";

type WorkProjectOrderBlockProps = {
  project: WorkProject;
};

export function WorkProjectOrderBlock({ project }: WorkProjectOrderBlockProps) {
  const estimate = getProjectEstimate(project);
  if (estimate) {
    const { params, notes } = estimate;
    const guide = params.fenceType === "metalloshtaketnik"
      ? { href: "/sovety/profnastil-ili-evroshtaketnik", label: "Сравнить штакетник и профлист" }
      : { href: "/sovety/zabor-dlya-dachi#compare", label: "Посчитать сетку с фасадом из профлиста" };
    return (
      <section className="min-w-0">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Сколько стоит похожий забор сегодня
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed">
          Для начала взяли {params.length} м, как на объекте, и высоту {formatHeightValue(params.height)} м.
          Измените параметры под свой участок. Стоимость включает материал и монтаж по текущим тарифам.
          Калитка и индивидуальная отделка в начальный расчёт не входят.
        </p>
        {notes.length > 0 && (
          <div className="my-4 max-w-3xl space-y-1 rounded-xl bg-[#edf6ef] p-4 text-sm leading-relaxed">
            {notes.map(note => <p key={note}>{note}</p>)}
          </div>
        )}
        <div className="mt-5">
          <CalculatorWidget config={getFencePageCalculatorConfig(params.fenceType)} initialParams={params} />
        </div>
        <div className="mt-4 flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:gap-x-5">
          <Link className="zp-detail" href={getFenceCalculatorHref(project)}>Все варианты монтажа и цены →</Link>
          <Link className="zp-detail" href={guide.href}>{guide.label} →</Link>
        </div>
      </section>
    );
  }
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
        Нужен похожий забор?
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
        Введите длину своего забора и выберите высоту. Калькулятор покажет цену
        с материалом и монтажом по текущим тарифам. Нестандартные размеры и
        сочетания материалов уточним на замере.
      </p>

      <div className="mt-5">
        <Link
          href={getFenceCalculatorHref(project)}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg zp-action px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
        >
          Рассчитать стоимость
        </Link>
      </div>
    </section>
  );
}
