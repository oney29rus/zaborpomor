const CALCULATOR_PATH_PREFIXES = [
  "/zabory/",
  "/arhangelsk",
  "/severodvinsk",
  "/novodvinsk",
  "/holmogory",
  "/primorskiy-rayon",
] as const;

/**
 * CTA «Рассчитать стоимость»:
 * — на главной и страницах с секцией калькулятора → #calculator;
 * — иначе → /#calculator.
 */
export function getCalculatorCtaHref(pathname: string): string {
  if (/^\/raboty\/[^/]+\/?$/.test(pathname)) return "#project-price";
  if (pathname === "/sovety/zabor-dlya-dachi") return "#compare";
  if (pathname === "/sovety/vybor-vorot") return "#comparison";
  if (pathname === "/uslugi/vintovye-svai") return "#piles";
  if (pathname === "/sovety/cena-profnastila") return "#calculator";
  if (pathname === "/sovety/sravnenie-smet") return "#quotes";
  if (pathname === "/sovety/profnastil-ili-evroshtaketnik") return "#materials";
  if (pathname === "/sovety/stoimost-zabora") return "#plot";
  if (/^\/(?:(?:severodvinsk|novodvinsk)\/)?vorota\/(otkatnye|raspashnye)\/?$/.test(pathname)) return "#gate-price";
  if (pathname === "/") {
    return "#calculator";
  }

  if (
    CALCULATOR_PATH_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return "#calculator";
  }

  return "/#calculator";
}
