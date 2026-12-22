"use client";

import { lengthDiscountNote } from "@/lib/pricing/fence-price-labels";
import { useState } from "react";
import { formatHeightValue, formatPrice, formatEstimate } from "@/lib/calculator/format";
import { FENCE_HEIGHTS, LENGTH_MIN, LENGTH_MAX, getPricePerMeter, getMeterRange, lineRange,
  METALLOSHTAKETNIK_GAP_2CM_SURCHARGE_PER_METER as gap,
  PROFNASTIL_DOUBLE_SIDED_SURCHARGE_PER_METER as paint,
} from "@/lib/calculator/prices";
import type { FenceHeight } from "@/lib/calculator/types";

export function MaterialCosts() {
  const [length, setLength] = useState("30");
  const [height, setHeight] = useState<FenceHeight>(1.8);
  const n = Number(length);
  const sheet = getPricePerMeter("profnastil",height);
  const picket = getPricePerMeter("metalloshtaketnik",height);
  const variants = [
    ["Профлист", getMeterRange("profnastil", height)],
    ["Профлист с окраской с двух сторон", getMeterRange("profnastil", height, paint)],
    ["Штакетник с зазором 4 см", getMeterRange("metalloshtaketnik", height)],
    ["Штакетник с зазором 2 см", getMeterRange("metalloshtaketnik", height, gap)],
    ["Шахматка в два ряда", getMeterRange("shtaketnik-shahmatka", height)],
  ] as const;
  const valid = /^\d+$/.test(length) && n >= LENGTH_MIN && n <= LENGTH_MAX;
  const field = "mt-1 block min-h-12 w-full rounded-xl border border-border bg-white px-3 text-base";
  return <section id="materials" className="mt-6 scroll-mt-24 rounded-2xl bg-[#edf6ef] p-4 sm:p-7">
    <h2 className="text-2xl font-bold">Сравните пять вариантов с установкой</h2>
    <p className="mt-2 text-sm">В расчёте одна линия забора без ворот, калитки и дополнительных работ. {lengthDiscountNote}</p>
    <div className="mt-4 grid max-w-md grid-cols-2 gap-3 text-sm font-semibold">
      <label>Длина, м<input className={field} inputMode="numeric" value={length} aria-invalid={!valid}
        onFocus={e=>e.currentTarget.select()} onChange={e=>setLength(e.target.value)} /></label>
      <label>Высота, м<select className={field} value={height} onChange={e=>setHeight(Number(e.target.value) as FenceHeight)}>
        {FENCE_HEIGHTS.map(h=><option key={h} value={h}>{formatHeightValue(h)}</option>)}
      </select></label>
    </div>
    <div role="status" className="mt-4">
      {valid ? <>
        <dl className="divide-y divide-border rounded-xl bg-white px-3 sm:px-5">
          {variants.map(([name,rate])=><div key={name} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm sm:text-base">
            <dt>{name}<span className="block text-xs text-muted">{formatEstimate(rate)}/м</span></dt>
            <dd className="shrink-0 font-semibold text-accent-text">{formatEstimate(lineRange(rate, n))}</dd>
          </div>)}
        </dl>
        <p className="mt-3 font-semibold">Разница между базовым профлистом и штакетником с зазором 4 см на {n} м — {formatPrice(n*Math.abs(picket-sheet))}.</p>
      </> : <p>Введите целую длину от {LENGTH_MIN} до {LENGTH_MAX} м.</p>}
    </div>
  </section>;
}
