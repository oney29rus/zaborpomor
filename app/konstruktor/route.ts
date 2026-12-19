import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { calculateFenceCost } from "@/lib/calculator/calculate";
import { LENGTH_MIN, LENGTH_MAX, LENGTH_DEFAULT } from "@/lib/calculator/prices";
import type { CalculatorParams } from "@/lib/calculator/types";

export const dynamic = "force-static";

const types = ["metalloshtaketnik", "profnastil", "3d-setka", "derevyannyy-shtaketnik"] as const;
const heights = [1.5, 1.8] as const;
const standard: CalculatorParams = {
  fenceType: types[0], length: LENGTH_DEFAULT, height: 1.8, gateType: "none",
  hasGateAutomation: false, hasWicket: false, hasDoubleSidedPaint: false,
  hasPPlank: false, metallVariant: "standard", gap: "4cm",
};

function quote(overrides: Partial<CalculatorParams>) {
  const result = calculateFenceCost({ ...standard, ...overrides });
  if (result.kind !== "priced") throw new Error("Нет тарифа для конструктора");
  return result;
}

export async function GET() {
  const template = await readFile(join(process.cwd(), "app", "konstruktor", "template.html"), "utf8");
  const config = {
    rates: types.map(fenceType => heights.map(height => quote({ fenceType, height }).pricePerMeter)),
    gateRates: (["none", "swing", "sliding"] as const).map(gateType => quote({ gateType }).breakdown.gateCost),
    motorRate: quote({ gateType: "sliding", hasGateAutomation: true }).breakdown.gateAutomationCost,
    wicketRate: quote({ hasWicket: true }).breakdown.wicketCost,
    minLen: LENGTH_MIN, maxLen: LENGTH_MAX, startLen: LENGTH_DEFAULT,
  };
  return new Response(template.replace("__ZP_PRICES__", JSON.stringify(config)), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
