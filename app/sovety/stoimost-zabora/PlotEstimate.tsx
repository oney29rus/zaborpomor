"use client";

import { useRef, useState } from "react";
import { lengthDiscountNote, lineLabel } from "@/lib/pricing/fence-price-labels";
import { getCalculatorFenceTypesSortedByPrice, LENGTH_MAX, LENGTH_MIN } from "@/lib/calculator/prices";
import { CalculatorWidget } from "@/components/calculator/CalculatorWidget";

const sides = ["Фасад", "Справа", "Задняя сторона", "Слева"];

export function PlotEstimate() {
  const detail = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(["20", "30", "20", "30"]);
  const [include, setInclude] = useState([true, true, true, true]);
  const [chosen, setChosen] = useState<number | null>(null);
  const length = values.reduce((total, raw, i) => total + (include[i] ? Number(raw) : 0), 0);
  const valid = length >= LENGTH_MIN && length <= LENGTH_MAX &&
    values.every((v, i) => !include[i] || (/^\d+$/.test(v) && Number(v) > 0));
  return (
    <section id="plot" className="my-8 scroll-mt-24 rounded-2xl bg-[#edf6ef] p-4 sm:p-7">
      <h2 className="text-2xl font-bold tracking-tight">Рассчитайте свой участок</h2>
      <p className="mt-2 text-sm">Введите длины в целых метрах. Снимите галочки со сторон, где забор уже есть. Для прямоугольного участка противоположные стороны равны.</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Примеры размеров">
        {[[20,30],[20,40],[25,40],[30,40]].map(([a,b]) =>
          <button key={a+"x"+b} type="button" className="min-h-11 rounded-lg border border-[#bacfc1] bg-white px-3 text-sm font-semibold text-accent-text"
            onClick={() => {
              setValues([a,b,a,b].map(String));
              setInclude([true,true,true,true]);
              setChosen(null);
            }}>{a*b/100} соток · {a} × {b} м</button>
        )}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {sides.map((name, i) => (
          <div key={name}>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
              <input type="checkbox" className="size-5 shrink-0 accent-[#11783f]" checked={include[i]}
                onChange={() => setInclude(include.map((v, n) => n === i ? !v : v))} />
              {name}
            </label>
            <input type="text" inputMode="numeric" aria-label={name + ", м"} maxLength={3}
              className="h-12 w-full rounded-xl border border-[#bacfc1] bg-white px-3 text-base disabled:opacity-40"
              disabled={!include[i]} value={values[i]} onFocus={e => e.currentTarget.select()}
              onChange={e => {
                const next = e.target.value;
                if (/^\d*$/.test(next)) setValues(values.map((v, n) => n === i ? next : v));
              }} />
          </div>
        ))}
      </div>
      <p className="mt-5 text-lg font-semibold" role="status">
        {valid ? `Длина ограждения — ${length} м` : `Проверьте длины сторон. Общая длина от ${LENGTH_MIN} до ${LENGTH_MAX} м.`}
      </p>
      {valid && <>
        <p className="mt-1 text-sm">Высота 1,8 м, с материалом и монтажом, без ворот и дополнительных опций. {lengthDiscountNote}</p>
        <dl className="my-4 divide-y divide-[#dce8df] rounded-xl bg-white px-3 sm:px-5">
          {getCalculatorFenceTypesSortedByPrice().map(item => (
            <div key={item.id} className="flex flex-wrap items-center justify-between gap-x-2 py-3 text-sm sm:text-base">
              <dt>{item.label}</dt>
              <dd className="font-semibold text-accent-text">{lineLabel(item.id, 1.8, length)}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={() => {
          setChosen(length);
          requestAnimationFrame(() => {
            detail.current?.focus({ preventScroll: true });
            detail.current?.scrollIntoView();
          });
        }} className="inline-flex cursor-pointer min-h-12 items-center rounded-xl bg-[#11783f] px-5 py-3 font-semibold text-white">
          {chosen && chosen !== length ? `Начать новый расчёт на ${length} м` : "Выбрать высоту и ворота →"}
        </button>
      </>}
      {chosen !== null && valid && chosen === length && <div id="calculator" className="mt-6 scroll-mt-24 focus:outline-none" tabIndex={-1} ref={detail}>
        <h3 className="mb-4 text-xl font-bold">Подробный расчёт</h3>
        <CalculatorWidget key={chosen} initialParams={{ length: chosen, height: 1.8 }} />
      </div>}
    </section>
  );
}
