import type { ServicePageAutomation } from "@/lib/service-pages/types";
import { formatPrice } from "@/lib/calculator/format";
import { GATE_AUTOMATION_NICE_PRICE, SLIDING_GATE_STANDALONE_FROM } from "@/lib/calculator/prices";

export function GateAutomationSection({ automation, checked, onChange }: {
  automation: ServicePageAutomation;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div>
      <label className="flex min-h-12 cursor-pointer items-center gap-3 text-base font-semibold">
        <input type="checkbox" className="size-5 shrink-0 accent-[#11683b]"
          checked={checked} onChange={(e) => onChange(e.target.checked)} />
        {automation.addonLabel} (+{formatPrice(GATE_AUTOMATION_NICE_PRICE)})
      </label>
      <p className="text-sm leading-relaxed text-muted">
        Ворота 4 м с электроприводом без заказа забора — от {formatPrice(SLIDING_GATE_STANDALONE_FROM + GATE_AUTOMATION_NICE_PRICE)}.
      </p>
    </div>
  );
}
