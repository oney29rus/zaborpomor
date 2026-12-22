import { WHY_BENEFITS } from "@/lib/why/benefits";
import { HOME_SECTION_TITLE } from "@/lib/homepage/mobile-styles";
import { SECTION_CONTAINER, SECTION_LABEL } from "@/lib/section-styles";
import { BenefitItem } from "./BenefitItem";
import { WarrantyHighlight } from "./WarrantyHighlight";

export function WhyUsSection() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="scroll-mt-24 bg-[#eff7f1] py-8 sm:py-14 lg:py-16">
      <div className={SECTION_CONTAINER}>
        <p className={SECTION_LABEL}>Почему мы</p>
        <h2 id="why-heading" className={HOME_SECTION_TITLE}>За что мы отвечаем</h2>
        <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-4 lg:grid-cols-[2fr_3fr] lg:gap-5">
          <WarrantyHighlight />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {WHY_BENEFITS.map((benefit) => (
              <BenefitItem key={benefit.icon} benefit={benefit} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
