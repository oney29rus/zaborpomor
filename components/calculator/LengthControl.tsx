"use client";

import { useState } from "react";
import {
  LENGTH_MAX,
  LENGTH_MIN,
  LENGTH_STEP,
} from "@/lib/calculator/prices";
import { clampLength } from "@/lib/calculator/calculate";

type LengthControlProps = {
  value: number;
  onChange: (value: number) => void;
  compactMobile?: boolean;
};

export function LengthControl({
  value,
  onChange,
  compactMobile = false,
}: LengthControlProps) {
  const [draft, setDraft] = useState<string | null>(null);
  const decrease = () => onChange(clampLength(value - LENGTH_STEP));
  const increase = () => onChange(clampLength(value + LENGTH_STEP));

  const handleInputChange = (raw: string) => {
    if (!/^\d*$/.test(raw)) return;
    setDraft(raw);
    if (raw !== "") onChange(clampLength(Number(raw)));
  };

  const btnClass = compactMobile
    ? "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-base font-medium text-foreground transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 lg:h-10 lg:w-10 lg:text-lg"
    : "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-xl font-medium text-foreground transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 lg:h-10 lg:w-10 lg:text-lg";

  const inputClass = compactMobile
    ? "h-11 w-full rounded-lg border border-border bg-surface px-3 pr-8 text-center text-base font-semibold text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent lg:h-10 lg:px-4 lg:pr-10 lg:text-base"
    : "h-12 w-full rounded-lg border border-border bg-surface px-4 pr-10 text-center text-lg font-semibold text-foreground outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent lg:h-10 lg:text-base";

  const controls = (
    <>
      <label htmlFor="fence-length" className="sr-only">
        Длина забора в метрах
      </label>
      <button
        type="button"
        aria-label="Уменьшить длину"
        onClick={decrease}
        disabled={value <= LENGTH_MIN}
        className={btnClass}
      >
        −
      </button>

      <div className="relative min-w-0 flex-1">
        <input
          id="fence-length"
          type="number"
          inputMode="numeric"
          min={LENGTH_MIN}
          max={LENGTH_MAX}
          step={LENGTH_STEP}
          value={draft ?? value}
          onFocus={(event) => event.currentTarget.select()}
          onBlur={() => setDraft(null)}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
          onChange={(event) => handleInputChange(event.target.value)}
          className={inputClass}
        />
        <span
          className={`pointer-events-none absolute inset-y-0 flex items-center text-muted ${
            compactMobile ? "right-2.5 text-xs lg:right-4 lg:text-sm" : "right-4 text-sm"
          }`}
        >
          м
        </span>
      </div>

      <button
        type="button"
        aria-label="Увеличить длину"
        onClick={increase}
        disabled={value >= LENGTH_MAX}
        className={btnClass}
      >
        +
      </button>
    </>
  );

  return (
    <div>
      {compactMobile ? (
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-13 shrink-0 text-sm font-semibold text-foreground"
          >
            Длина
          </span>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 lg:gap-2">
            {controls}
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">{controls}</div>
      )}

      {draft !== null && (Number(draft) < LENGTH_MIN || Number(draft) > LENGTH_MAX) && (
        <p role="status" className="mt-1 text-sm text-accent-text">
          Укажите длину от {LENGTH_MIN} до {LENGTH_MAX} м
        </p>
      )}

      <input
        type="range"
        min={LENGTH_MIN}
        max={LENGTH_MAX}
        step={LENGTH_STEP}
        value={value}
        onChange={(event) => onChange(clampLength(Number(event.target.value)))}
        aria-label="Длина забора, ползунок"
        className={`w-full cursor-pointer appearance-none rounded-full bg-border accent-accent lg:h-1.5 ${
          compactMobile
            ? "mt-1.5 hidden h-1.5 lg:block lg:mt-2"
            : "mt-4 h-2 lg:mt-2"
        }`}
      />

      <div
        className={`flex justify-between text-xs text-muted lg:hidden ${
          compactMobile ? "hidden" : "mt-1"
        }`}
      >
        <span>{LENGTH_MIN} м</span>
        <span>{LENGTH_MAX} м</span>
      </div>
    </div>
  );
}
