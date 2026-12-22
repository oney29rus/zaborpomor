import { SpotArt, type Illustration } from "@/components/ui/SpotArt";
import type { FencePageProcessStep } from "@/lib/fence-pages/types";

export function stepArt(title: string): Illustration {
  if (/заявк/i.test(title)) return "request";
  if (/расч[её]т/i.test(title)) return "estimate";
  if (/замер|разметк/i.test(title)) return "measure";
  if (/при[её]мк|^готов/i.test(title)) return "done";
  if (/изготовлен/i.test(title)) return "factory";
  if (/монтаж/i.test(title)) return "crew";
  if (/креп/i.test(title)) return "fastener";
  if (/свай|столб|лаг/i.test(title)) return "soil";
  return "supply";
}

export function ProcessStepItem({ step }: { step: FencePageProcessStep }) {
  const art = stepArt(step.title);
  const done = art === "done";
  return (
    <li className={`flex items-center gap-4 rounded-2xl border p-3.5 shadow-[0_2px_5px_#183c240a] sm:p-4 ${done ? "border-[#b1dcc0] bg-[#eaf7ee]" : "border-[#dfeae3] bg-white"}`}>
      <div className="relative shrink-0">
        <SpotArt name={art} small />
        <span className="absolute -top-1.5 -left-1.5 grid size-5 place-items-center rounded-full bg-[#116b3a] text-[0.6875rem] font-bold text-white ring-2 ring-white">
          {step.step}
        </span>
      </div>
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <h3 className={`font-bold leading-snug tracking-tight ${done ? "text-[#105d33]" : "text-[#12271b]"}`}>{step.title}</h3>
        {step.description && <p className="mt-1 text-sm leading-snug text-[#485b50]">{step.description}</p>}
      </div>
    </li>
  );
}
