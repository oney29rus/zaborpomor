"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/calculator/format";
import { SCREW_PILE_57_PRICE, SCREW_PILE_76_PRICE } from "@/lib/calculator/prices";
import { SECTION_CONTAINER } from "@/lib/section-styles";

export function PileEstimate() {
  const [amount, setAmount] = useState("10");
  const count = Number(amount);
  return (
    <section id="piles" className="scroll-mt-24 bg-[#edf5ee] py-7 sm:py-10">
      <div className={SECTION_CONTAINER}>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Винтовые сваи под забор с монтажом в Архангельске</h2>
        <p className="mt-3 max-w-3xl">Если в смете уже указано количество свай, введите его и сравните два диаметра. Считаем материал, оголовки, заполнение ЦПС и установку. Каркас и секции забора оплачиваются отдельно.</p>
        <div className="mt-5 grid items-center gap-3 sm:grid-cols-[1fr_2fr]">
          <label className="font-semibold">Количество свай, шт.
            <input value={amount} inputMode="numeric" maxLength={4}
              className="mt-2 h-12 w-full rounded-xl border border-[#bacfc1] bg-white px-4 text-base"
              onFocus={e=>e.currentTarget.select()} onChange={e=>{if (/^\d*$/.test(e.target.value)) setAmount(e.target.value)}} />
          </label>
          <div role="status" className="grid gap-3 sm:grid-cols-2">
            {count>0 ? ([["57", SCREW_PILE_57_PRICE],["76",SCREW_PILE_76_PRICE]] as const).map(([size,rate])=>
              <div key={size} className="rounded-xl bg-white p-4">
                <p className="text-sm">Ø{size} мм · {count} × {formatPrice(rate)}</p>
                <p className="mt-1 text-xl font-bold text-accent-text">от {formatPrice(count*rate)}</p>
              </div>) : <p>Введите количество свай больше нуля.</p>}
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm">Количество, длину и диаметр опор уточняем по грунту, рельефу, расположению ворот и конструкции забора. Если плана пока нет, достаточно сообщить длину сторон и ширину въезда.</p>
        <a href="#request" className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent-text">Уточнить количество и стоимость на замере →</a>
      </div>
    </section>
  );
}
