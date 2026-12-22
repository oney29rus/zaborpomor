"use client";

import { lengthDiscountNote } from "@/lib/pricing/fence-price-labels";
import { useState } from "react";
import { calculateFenceCost } from "@/lib/calculator/calculate";
import { formatHeightValue, formatPrice, formatRange } from "@/lib/calculator/format";
import {
  lineRange, FENCE_HEIGHTS, getCalculatorFenceTypes, LENGTH_MIN, LENGTH_MAX,
  SLIDING_GATE_STANDALONE_FROM, SWING_GATE_STANDALONE_FROM,
  GATE_AUTOMATION_NICE_PRICE,
} from "@/lib/calculator/prices";
import type { FenceHeight, FenceTypeId } from "@/lib/calculator/types";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import type { ServicePageAutomation } from "@/lib/service-pages/types";
import { GateAutomationSection } from "./GateAutomationSection";

const field = "mt-1 block min-h-12 w-full rounded-xl border border-border bg-white px-3 text-base font-medium";

export function GateEstimate({ sliding, automation }: {
  sliding: boolean;
  automation?: ServicePageAutomation;
}) {
  const [bundle, setBundle] = useState(false);
  const [motor, setMotor] = useState(false);
  const [length, setLength] = useState("30");
  const [height, setHeight] = useState<FenceHeight>(1.8);
  const [type, setType] = useState<FenceTypeId>("profnastil");
  const meters = Number(length);
  const valid = /^\d+$/.test(length) && meters >= LENGTH_MIN && meters <= LENGTH_MAX;
  const standalone = sliding ? SLIDING_GATE_STANDALONE_FROM : SWING_GATE_STANDALONE_FROM;
  const drive = sliding && motor ? GATE_AUTOMATION_NICE_PRICE : 0;
  const quote = bundle && valid ? calculateFenceCost({
    fenceType: type, length: meters, height, gateType: sliding ? "sliding" : "swing",
    hasGateAutomation: motor, hasWicket: false, hasDoubleSidedPaint: false,
    hasPPlank: false, metallVariant: "standard", gap: "4cm",
  }) : null;
  const result = quote?.kind === "priced" ? quote : null;

  return (
    <section id="gate-price" className="scroll-mt-24 bg-[#edf5ee] py-7 sm:py-12">
      <div className={SECTION_CONTAINER}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Сколько стоят {sliding ? "откатные" : "распашные"} ворота 4 м с установкой
        </h2>
        <div className="mt-5 grid items-start gap-5 md:grid-cols-2 md:gap-9">
          <div className="grid min-w-0 gap-3">
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Состав заказа">
              {["Только ворота", "Вместе с забором"].map((name, i) => (
                <button key={name} type="button" aria-pressed={bundle === Boolean(i)}
                  onClick={() => setBundle(Boolean(i))}
                  className="min-h-12 rounded-xl border border-border bg-white px-2 py-2 text-sm font-semibold aria-pressed:border-[#11683b] aria-pressed:bg-[#11683b] aria-pressed:text-white sm:text-base">
                  {name}
                </button>
              ))}
            </div>
            {bundle && (
              <div className="grid min-w-0 gap-3 text-sm font-semibold">
                <label>Материал забора
                  <select className={field} value={type} onChange={(e) => setType(e.target.value as FenceTypeId)}>
                    {getCalculatorFenceTypes().map(({id, label}) =>
                      <option key={id} value={id}>{label}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label>Длина линии, м
                    <input className={field} inputMode="numeric" value={length}
                      aria-invalid={!valid} aria-describedby="length-hint"
                      onChange={(e) => setLength(e.target.value)} />
                  </label>
                  <label>Высота, м
                    <select className={field} value={height} onChange={(e) => setHeight(Number(e.target.value) as FenceHeight)}>
                      {FENCE_HEIGHTS.map((h) => <option key={h} value={h}>{formatHeightValue(h)}</option>)}
                    </select>
                  </label>
                </div>
                <p id="length-hint" className="font-normal leading-relaxed">
                  Укажите всю линию вместе с проёмом 4 м. Вычитать ширину ворот не нужно.
                  {type === "metalloshtaketnik" && " Штакетник в один ряд с зазором 4 см."}
                </p>
              </div>
            )}
            {sliding && automation && <GateAutomationSection automation={automation} checked={motor} onChange={setMotor} />}
          </div>
          <div className="rounded-2xl border border-[#d8e6db] bg-white p-4 sm:p-6">
            <div aria-live="polite" aria-atomic="true">
              {bundle && !result ? (
                <p className="font-semibold text-[#942719]">Введите целую длину от {LENGTH_MIN} до {LENGTH_MAX} м.</p>
              ) : (
                <>
                  <p className="text-sm font-medium text-muted">{bundle ? "Забор с воротами" : "Ворота под ключ"}{drive > 0 && " и автоматика"}</p>
                  <p className="mt-1 text-[clamp(1.125rem,5.4vw,1.625rem)] font-bold tracking-tight text-accent-text">{result ? formatRange(result.totalRange) : `от ${formatPrice(standalone + drive)}`}</p>
                  <dl className="mt-4 grid gap-2 border-t border-border pt-3 text-sm">
                    {result && <div className="flex flex-wrap justify-between gap-1"><dt>{meters} м × {formatRange(result.meterRange)}/м</dt><dd>{formatRange(lineRange(result.meterRange, meters))}</dd></div>}
                    <div className="flex flex-wrap justify-between gap-1"><dt>{bundle ? "Доплата за ворота" : "Ворота 4 м"}</dt><dd>{formatPrice(result?.breakdown.gateCost ?? standalone)}</dd></div>
                    {drive > 0 && <div className="flex flex-wrap justify-between gap-1"><dt>Автоматика Nice</dt><dd>{formatPrice(drive)}</dd></div>}
                  </dl>
                </>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">Калитку и дополнительные работы считаем отдельно. {bundle ? lengthDiscountNote : "Итог зависит от заполнения и условий монтажа."}</p>
            <a href="#request" className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-[#11683b] px-3 py-2 text-center font-semibold text-white">Записаться на бесплатный замер</a>
          </div>
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed">{sliding
          ? "Перед замером проверьте, сколько места вдоль забора до ближайшего угла, дерева или калитки. Для отката нужен запас под противовес."
          : "Отметьте на земле, где будут проходить створки. Проверьте, останется ли место для машины и не помешает ли уклон открыть ворота."}</p>
      </div>
    </section>
  );
}
