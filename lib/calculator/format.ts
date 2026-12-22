import type { FenceHeight, PriceRange } from "@/lib/calculator/types";

const currencyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return currencyFormatter.format(amount);
}

export function formatRange({ min, max }: PriceRange): string {
  return min === max ? formatPrice(min) : `${min.toLocaleString("ru-RU")}–${formatPrice(max)}`;
}

export function formatEstimate(range: PriceRange): string {
  return range.min === range.max ? `от ${formatPrice(range.min)}` : formatRange(range);
}

export function formatLength(meters: number): string {
  return `${meters} м`;
}

export function formatHeightValue(height: FenceHeight | number): string {
  return height.toFixed(1).replace(".", ",");
}

export function formatHeight(height: FenceHeight): string {
  return `Высота ${formatHeightValue(height)} м`;
}

export function formatGateType(
  gateType: "none" | "swing" | "sliding",
): string {
  switch (gateType) {
    case "none":
      return "Без ворот";
    case "swing":
      return "Распашные ворота";
    case "sliding":
      return "Откатные ворота";
    default:
      return "";
  }
}

export function formatGateTypeShort(
  gateType: "none" | "swing" | "sliding",
): string {
  switch (gateType) {
    case "none":
      return "без ворот";
    case "swing":
      return "распашные ворота";
    case "sliding":
      return "откатные ворота";
    default:
      return "";
  }
}

export function formatMetallVariant(variant: "standard" | "shahmatka"): string {
  return variant === "shahmatka"
    ? "металлоштакетник «шахматка»"
    : "металлоштакетник";
}

export function formatGap(
  gap: "4cm" | "2cm" | "closed" | "shahmatka",
): string {
  switch (gap) {
    case "4cm":
      return "зазор 4 см";
    case "2cm":
      return "зазор 2 см";
    case "closed":
      return "без зазора";
    case "shahmatka":
      return "шахматка";
    default:
      return "";
  }
}
