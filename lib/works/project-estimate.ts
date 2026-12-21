import type { CalculatorParams, FenceTypeId, GapOption } from "@/lib/calculator/types";
import { LENGTH_MAX, LENGTH_MIN } from "@/lib/calculator/prices";
import { formatHeightValue } from "@/lib/calculator/format";
import { deriveWorkProjectGate } from "./project-detail";
import type { WorkProject } from "./types";

const supported: Partial<Record<WorkProject["filterCategory"], FenceTypeId>> = {
  metalloshtaketnik: "metalloshtaketnik",
  "3d": "3d-setka",
  setka: "svarka-setka",
  "setka-pvh": "svarka-setka-pvh",
};

// Historical prices, gifts and non-standard dimensions are never used as current offers.
export function getProjectEstimate(project: WorkProject) {
  const fenceType = supported[project.filterCategory];
  const length = project.length;
  if (!fenceType || !length || !Number.isInteger(length) || length < LENGTH_MIN || length > LENGTH_MAX) return null;
  const gate = deriveWorkProjectGate(project);
  const height = project.height === 1.5 || project.height === 2 ? project.height : 1.8;
  const metal = fenceType === "metalloshtaketnik";
  const gap: GapOption = metal && project.configuration?.includes("шахмат")
    ? "shahmatka" : metal && project.gap === "2 см" ? "2cm" : "4cm";
  const params: CalculatorParams = {
    length, height, fenceType, gap, metallVariant: "standard",
    gateType: gate === "Откатные" ? "sliding" : gate === "Распашные" ? "swing" : "none",
    hasGateAutomation: false, hasWicket: false, hasDoubleSidedPaint: false, hasPPlank: false,
  };
  const notes: string[] = [];
  if (project.height === null) notes.push("Высоту 1,8 м взяли для примера, в карточке объекта она не указана.");
  else if (height !== project.height) notes.push(`На фото высота ${String(project.height).replace(".", ",")} м. В расчёте выбрана ближайшая стандартная высота ${formatHeightValue(height)} м.`);
  if (metal && gap === "4cm") {
    if (project.gap && project.gap !== "4 см") notes.push(`На фото просвет ${project.gap}. В расчёте выбран стандартный зазор 4 см. Стоимость нестандартного шага уточним на замере.`);
    else notes.push("Для сравнения выбрали стандартные планки в один ряд с зазором 4 см.");
  }
  if (gate === "Есть") notes.push("Тип ворот на объекте не указан. Если нужен въезд, выберите его ниже.");
  if (params.gateType !== "none") notes.push(`Для примера в линию длиной ${length} м включили проём 4 м без автоматики. Вычитать его из общей длины не нужно.`);
  return { params, notes };
}
