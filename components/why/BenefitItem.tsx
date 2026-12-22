import { SpotArt } from "@/components/ui/SpotArt";
import type { WhyBenefit } from "@/lib/why/benefits";

export function BenefitItem({ benefit }: { benefit: WhyBenefit }) {
  return (
    <article className="flex items-start gap-3 rounded-2xl border border-[#deebe1] bg-white p-3.5 shadow-[0_2px_5px_#183c2410] sm:flex-col sm:p-5">
      <SpotArt name={benefit.icon} />
      <div>
        <h3 className="font-bold leading-snug tracking-tight text-[#12271b] sm:text-lg">{benefit.title}</h3>
        <p className="mt-1 text-sm leading-snug text-[#485b50] sm:leading-relaxed">{benefit.description}</p>
      </div>
    </article>
  );
}
