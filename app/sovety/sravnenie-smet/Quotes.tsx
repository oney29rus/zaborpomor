"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/calculator/format";

const names = ["Длина забора, м", "Первая цена, ₽/м", "Вторая цена, ₽/м", "Доплаты к первой, ₽", "Доплаты ко второй, ₽"];
const example = ["50", "2900", "3600", "0", "0"];

export function Quotes() {
  const [values, set] = useState(example);
  const valid = values.map((s, i) => /^\d{1,7}$/.test(s) && (i > 2 || Number(s) > 0));
  const [meters, first, second, extraA, extraB] = values.map(Number);
  const a = meters * first + extraA;
  const b = meters * second + extraB;
  return <section id="quotes" className="mt-6 scroll-mt-24 rounded-2xl bg-[#edf6ef] p-4 sm:p-7">
    <h2 className="text-2xl font-bold tracking-tight">Сравните свои предложения</h2>
    <p className="mt-2 max-w-2xl leading-relaxed">Введите целые числа. В доплаты внесите общей суммой только то, что не вошло в цену метра. Если всё включено, оставьте ноль.</p>
    <div className="mt-4 grid max-w-2xl grid-cols-2 gap-3">
      {names.map((name, i) => <label key={name} className={`flex flex-col justify-between gap-1 text-sm font-semibold ${!i ? "col-span-2" : ""}`}>
        {name}
        <input className="min-h-12 w-full rounded-xl border border-[#bacfc1] bg-white px-3 text-base aria-invalid:border-red-700"
          inputMode="numeric" value={values[i]} aria-invalid={!valid[i]}
          onFocus={e=>e.currentTarget.select()}
          onChange={e=>{const next=e.target.value.replace(/\s/g,"");set(values.map((v,j)=>i===j?next:v));}} />
      </label>)}
    </div>
    <div role="status" className="mt-4 max-w-2xl rounded-xl bg-white p-4">
      {valid.every(Boolean) ? <>
        <dl className="space-y-2">
          {[a,b].map((v,i)=><div key={i} className="flex flex-wrap justify-between gap-1">
            <dt>{i ? "Вторая смета" : "Первая смета"}</dt><dd className="font-bold">{formatPrice(v)}</dd>
          </div>)}
        </dl>
        <p className="mt-3 border-t border-border pt-3 text-lg font-bold text-accent-text">
          {a===b ? "Итоговая цена совпадает" : `${a<b?"Первая":"Вторая"} дешевле на ${formatPrice(Math.abs(a-b))}`}
        </p>
      </> : <p>Введите длину и цены больше нуля, доплаты от нуля. До семи цифр в каждом поле.</p>}
    </div>
    <button type="button" onClick={()=>set(example)} className="mt-2 min-h-11 font-semibold text-accent-text">Вернуть пример ↺</button>
  </section>;
}
