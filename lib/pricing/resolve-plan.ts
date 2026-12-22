import { getFenceTypeConfig } from "@/lib/calculator/prices";
import { fencePriceFromLabel15 } from "./fence-price-labels";
import type { FeaturedPricePlan } from "@/lib/pricing/featured-plans";

export function getPlanPriceLabel(fenceTypeId: FeaturedPricePlan["fenceTypeId"]): string {
  const config = getFenceTypeConfig(fenceTypeId);
  const price = config.pricePerMeter15;

  if (price === null) {
    return "Цена по расчёту";
  }

  return fencePriceFromLabel15(fenceTypeId);
}

export function getPlanTitle(fenceTypeId: FeaturedPricePlan["fenceTypeId"]): string {
  return getFenceTypeConfig(fenceTypeId).label;
}
