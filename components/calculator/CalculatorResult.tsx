"use client";

import { lengthDiscountNote } from "@/lib/pricing/fence-price-labels";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TrackedPhoneLink } from "@/components/leads/TrackedPhoneLink";
import type { CalculatorParameterFlags } from "@/lib/calculator/config";
import { formatRange } from "@/lib/calculator/format";
import type {
  CalculatorParams,
  CalculatorResult as CalculatorResultType,
} from "@/lib/calculator/types";
import { buildCalculatorSummaryLine } from "@/lib/leads/format-calculator-lead";
import { CalculatorSubmitForm } from "./CalculatorSubmitForm";

const meshNote = "У сетки на цену также влияет толщина прутка.";
const picketNote = "У штакетника учитываем толщину планок и окраску с одной или двух сторон.";
const materialNotes: Partial<Record<CalculatorParams["fenceType"], string>> = {
  profnastil: "Учитываем толщину профлиста, окраску с одной или двух сторон и наличие П‑образной планки по верхнему краю.",
  metalloshtaketnik: picketNote,
  "shtaketnik-shahmatka": picketNote,
  "derevyannyy-shtaketnik": picketNote,
  "3d-setka": meshNote,
  "svarka-setka": meshNote,
  "svarka-setka-pvh": meshNote,
};

type CalculatorResultProps = {
  params: CalculatorParams;
  result: CalculatorResultType;
  parameterFlags: CalculatorParameterFlags;
  compactMobile?: boolean;
};

export function CalculatorResult({
  params,
  result,
  parameterFlags,
  compactMobile = false,
}: CalculatorResultProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const formAnchorRef = useRef<HTMLDivElement>(null);

  const shellClass = compactMobile
    ? "mt-4 border-t border-border pt-4"
    : "border-t border-border pt-4 lg:border-t-0 lg:pt-0";

  const summaryLine = buildCalculatorSummaryLine(params, parameterFlags);

  const handleOpenForm = () => {
    setIsFormOpen(true);
  };

  useEffect(() => {
    if (!isFormOpen || !compactMobile) {
      return;
    }

    formAnchorRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [compactMobile, isFormOpen]);

  return (
    <div className={shellClass}>
      <p
        className={`font-medium text-muted ${compactMobile ? "text-xs lg:text-sm" : "text-sm"}`}
      >
        Ориентировочная стоимость до скидки
      </p>

      {result.kind === "priced" ? (
        <div aria-live="polite" aria-atomic="true">
          <p className="mt-1 text-[clamp(1.25rem,6.3vw,1.75rem)] font-bold leading-tight tracking-tight text-foreground">
            {formatRange(result.totalRange)}
          </p>
          <p className="mt-1 text-sm font-semibold text-accent-text">
            {formatRange(result.meterRange)}/м{params.gateType !== "none" && " без ворот"}
          </p>
        </div>
      ) : (
        <p className="mt-2 text-[clamp(1.5rem,4vw,1.875rem)] font-bold leading-tight tracking-tight text-foreground">
          {result.message}
        </p>
      )}

      <p
        className={`text-foreground/80 ${compactMobile ? "mt-2 text-sm leading-snug lg:mt-3 lg:text-[0.875rem]" : "mt-3 text-sm lg:text-[0.875rem]"}`}
      >
        {summaryLine}
      </p>

      {params.hasWicket && <p className="mt-1 text-sm">Калитку рассчитаем отдельно.</p>}

      <div className="mt-3 rounded-xl bg-[#eff7f1] px-3.5 py-3 text-sm leading-snug text-[#254631]">
        <p>Цена зависит от комплектации. {lengthDiscountNote}</p>
        <details className="mt-2">
          <summary className="cursor-pointer font-semibold text-accent-text">
            Что влияет на цену?
          </summary>
          <p className="mt-2">
            С учётом грунта и высоты забора подберём длину столбов (3–5 м),
            толщину стенки и расстояние между столбами. От толщины стенки зависит срок службы забора.
          </p>
          {materialNotes[params.fenceType] && (
            <p className="mt-2">{materialNotes[params.fenceType]}</p>
          )}
        </details>
      </div>

      <div className={compactMobile ? "mt-3 lg:mt-4" : "mt-4"}>
        {!isFormOpen ? (
          <Button
            type="button"
            className={`w-full ${compactMobile ? "!min-h-12 !bg-[#11783f] hover:!bg-[#0b6333]" : ""}`}
            onClick={handleOpenForm}
          >
            Получить точный расчёт
          </Button>
        ) : null}
      </div>

      <div ref={formAnchorRef}>
        {isFormOpen ? (
          <CalculatorSubmitForm
            params={params}
            result={result}
            parameterFlags={parameterFlags}
            compactMobile={compactMobile}
          />
        ) : null}
      </div>

      <p
        className={`text-center ${compactMobile ? "mt-2 max-lg:hidden lg:mt-3" : "mt-3"}`}
      >
        <TrackedPhoneLink
          location="calculator_result"
          className="text-sm font-semibold text-foreground transition-colors hover:text-accent"
        />
      </p>
    </div>
  );
}
