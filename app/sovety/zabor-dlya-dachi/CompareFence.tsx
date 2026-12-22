"use client";

import { lengthDiscountNote } from "@/lib/pricing/fence-price-labels";
import { useState } from "react";
import { LeadForm } from "@/components/cta/LeadForm";
import { formatHeightValue, formatPrice, formatRange } from "@/lib/calculator/format";
import { FENCE_HEIGHTS, getPricePerMeter, addRanges, getMeterRange, lineRange, LENGTH_MIN, LENGTH_MAX } from "@/lib/calculator/prices";
import type { FenceHeight } from "@/lib/calculator/types";
import type { CalculatorLeadData } from "@/lib/leads/types";

const meshOptions = [
  ["svarka-setka", "Сетка оцинкованная"],
  ["svarka-setka-pvh", "Сварная сетка ПВХ"],
  ["3d-setka", "3D-сетка"],
] as const;
const field = "mt-1 h-12 w-full min-w-0 rounded-xl border border-[#bdcec4] bg-white px-3 text-base";
const row = "flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 py-2";

export function CompareFence() {
  const [meters, setMeters] = useState("100");
  const [front, setFront] = useState("20");
  const [height, setHeight] = useState<FenceHeight>(1.8);
  const [meshIndex, setMeshIndex] = useState(0);
  const [mesh, label] = meshOptions[meshIndex];
  const length = Number(meters);
  const solid = Number(front);
  const open = length - solid;
  const error = length < LENGTH_MIN || length > LENGTH_MAX
    ? `Укажите общую длину от ${LENGTH_MIN} до ${LENGTH_MAX} м.`
    : !front || solid > length ? `Укажите от 0 до ${length} м профлиста.` : "";
  const sheetRate = getPricePerMeter("profnastil", height);
  const meshRate = getPricePerMeter(mesh, height);
  const sheetRange = getMeterRange("profnastil", height);
  const meshRange = getMeterRange(mesh, height);
  const frontRange = lineRange(sheetRange, solid);
  const openRange = lineRange(meshRange, open);
  const estimate = formatRange(addRanges(frontRange, openRange));
  const total = solid * sheetRate + open * meshRate;
  const saved = length * sheetRate - total;
  const parts = [solid && `Профнастил — ${solid} м`, open && `${label} — ${open} м`].filter(Boolean).join(", ");
  const data: CalculatorLeadData = {
    fenceType: !open ? "profnastil" : !solid ? mesh : "combined",
    fenceTypeLabel: !open ? "Профнастил" : !solid ? label : "Профнастил и сетка",
    executionVariant: parts, gap: null, length, height, gateType: "none", gateTypeLabel: "Без ворот",
    hasGateAutomation: false, hasWicket: false, estimatedCost: total, estimatedCostLabel: `${estimate} до скидки`,
    summaryLine: `${parts}. Высота ${formatHeightValue(height)} м, без ворот и калитки`,
  };

  return (
    <section id="compare" className="my-8 scroll-mt-24 rounded-3xl bg-[#edf5ee] p-4 sm:p-7">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Сравните сметы для своего участка</h2>
      <p className="mt-2 text-sm leading-relaxed">Укажите в целых метрах только те стороны, которые нужно огородить. В общую длину уже входит участок из профлиста.</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:gap-8">
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-3 text-sm font-semibold">
            {([["Весь забор, м", meters, setMeters], ["Из них профлист, м", front, setFront]] as const).map(([name, value, set]) =>
              <label key={name} className="flex min-w-0 flex-col justify-end">{name}
                <input inputMode="numeric" className={field} value={value} maxLength={3} onFocus={e=>e.currentTarget.select()}
                  onChange={e=>{if (/^\d*$/.test(e.target.value)) set(e.target.value)}} />
              </label>)}
          </div>
          <fieldset className="mt-4">
            <legend className="text-sm font-semibold">Высота ограждения</legend>
            <div className="mt-2 flex gap-2">
              {FENCE_HEIGHTS.map(h=><button key={h} type="button" aria-pressed={h === height} onClick={()=>setHeight(h)}
                className="min-h-11 flex-1 cursor-pointer rounded-xl border border-[#bdcec4] bg-white font-semibold aria-pressed:border-[#11653a] aria-pressed:bg-[#11653a] aria-pressed:text-white">{formatHeightValue(h)} м</button>)}
            </div>
          </fieldset>
          <label className="mt-4 block text-sm font-semibold">Остальная часть забора
            <select className={field} value={meshIndex} onChange={e=>setMeshIndex(Number(e.target.value))}>
              {meshOptions.map(([key,name],i)=><option key={key} value={i}>{name}</option>)}
            </select>
          </label>
          <div aria-live="polite" className="mt-5">
            {error ? <p className="text-red-800">{error}</p> : <>
              <div aria-hidden="true" className="flex h-5 overflow-hidden rounded-md bg-[#76b58a]">
                <div className="bg-[#374751]" style={{width:`${100*solid/length}%`}} />
              </div>
              <div className="mt-2 flex flex-wrap justify-between gap-2 text-sm font-medium">
                <span className="text-[#374751]">Профлист · {solid} м</span><span className="text-[#11653a]">Сетка · {open} м</span>
              </div>
              <p className="mt-4 text-sm">Если закрыть все {length} м профлистом — <strong>{formatRange(lineRange(sheetRange, length))}</strong>. Если выбрать только сетку — <strong>{formatRange(lineRange(meshRange, length))}</strong>.</p>
            </>}
          </div>
        </div>
        {!error && <div className="min-w-0 rounded-2xl bg-white p-4 sm:p-5">
          <div role="status">
            <p className="text-sm font-medium">Ваш вариант с установкой · {length} м</p>
            <p className="mt-1 text-[clamp(1.125rem,5.5vw,1.625rem)] font-bold tracking-tight text-[#115f36]">{estimate}</p>
            <dl className="mt-3 divide-y divide-border text-sm">
              {solid>0 && <div className={row}><dt>Профлист · {solid} м</dt><dd className="font-semibold">{formatRange(frontRange)}</dd></div>}
              {open>0 && <div className={row}><dt>{label} · {open} м</dt><dd className="font-semibold">{formatRange(openRange)}</dd></div>}
            </dl>
            {saved>0 && <p className="mt-2 rounded-lg bg-[#eff7f1] p-3 text-sm font-semibold text-[#115f36]">По базовым ценам экономия составит {formatPrice(saved)} по сравнению со сплошным профлистом</p>}
          </div>
          <p className="mt-3 text-sm text-[#48574e]">Без ворот, калитки и дополнительных работ. {lengthDiscountNote}</p>
          <LeadForm className="mt-3" submitLabel="Уточнить смету" calculator={data} />
        </div>}
      </div>
    </section>
  );
}
