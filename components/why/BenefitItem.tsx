import type { WhyBenefit } from "@/lib/why/benefits";

type BenefitItemProps = {
  benefit: WhyBenefit;
  compactMobile?: boolean;
};

export function BenefitItem({ benefit, compactMobile = false }: BenefitItemProps) {
  return (
    <article className="max-sm:grid max-sm:grid-cols-[2rem_1fr] max-sm:gap-x-2">
      <p className="text-xs font-semibold tracking-[0.1em] text-accent max-sm:row-span-2 max-sm:pt-1">
        {benefit.step}
      </p>
      <h3
        className={`font-bold leading-snug text-foreground ${
          compactMobile
            ? "text-base sm:mt-2 lg:text-lg"
            : "mt-2 text-base sm:text-lg"
        }`}
      >
        {benefit.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#526059] sm:mt-2">{benefit.description}</p>
    </article>
  );
}
