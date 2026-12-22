import type { WhyBenefit } from "@/lib/why/benefits";

const drawings = {
  factory: (
    <>
      <path d="M51 35V12h9l2 35" fill="#6fba94" />
      <path d="M51 18h9" />
      <path d="M10 58V32l17-10v11l18-11v12l20-10v34Z" fill="#fff" />
      <path d="M16 40h9v6h-9zm15 0h9v6h-9z" fill="#ffca63" />
      <path d="M46 58V40h13v18" fill="#24915a" />
      <path d="M47 46h11M47 51h11M6 58h63" />
      <path d="M54 7c4-5 8 1 13-4" stroke="#61a887" />
    </>
  ),
  crew: (
    <>
      <path d="M15 46V33l23-17 22 16v15" fill="#fff" />
      <path d="m9 36 29-23 28 23" strokeWidth="5" />
      <path d="M31 29h13v13H31Z" fill="#97d4af" />
      <path d="M10 53q0-19 22-22h10q21 3 21 22Z" fill="#ffcb64" />
      <path d="m31 47-2-15q7-5 15 0l-2 15" fill="#ffdf8a" />
      <path d="M20 44v7m33-7v7" />
      <rect x="6" y="51" width="61" height="8" rx="4" fill="#ffb341" />
    </>
  ),
  estimate: (
    <>
      <rect x="14" y="10" width="40" height="52" rx="5" fill="#65b589" />
      <path d="M19 16h30v40H19Z" fill="white" />
      <rect x="25" y="7" width="18" height="11" rx="3" fill="#ffca63" />
      <path d="m24 28 2 2 4-5m-6 14 2 2 4-5m5-8h8m-8 11h5M24 49h10" />
      <circle cx="53" cy="48" r="14" fill="#137647" />
      <path d="M50 56V40h5a4.5 4.5 0 0 1 0 9h-8m0 4h9" stroke="white" />
    </>
  ),
  soil: (
    <>
      <path d="M6 36h60v23H6Z" fill="#ffe0a4" stroke="none" />
      <path d="M6 46q13-6 27 0t33-1v14H6Z" fill="#e5ae68" stroke="none" />
      <path d="M14 15h37v17H14Z" fill="#86cfa4" />
      <path d="M25 15v17m8-17v17m8-17v17" stroke="#32855e" />
      <path d="M12 10h7v44h-7zm34 0h7v44h-7z" fill="#176645" />
      <path d="M5 36h62m-41 6h2m9 9h2m19-9h2M60 27l4-7m-5 8-1-5" />
      <path d="M25 9h15m-12-3-3 3 3 3m9-6 3 3-3 3" stroke="#258452" />
    </>
  ),
};

export function BenefitItem({ benefit }: { benefit: WhyBenefit }) {
  return (
    <article className="flex items-start gap-3 rounded-2xl border border-[#deebe1] bg-white p-3.5 shadow-[0_2px_5px_#183c2410] sm:flex-col sm:p-5">
      <svg
        viewBox="0 0 72 68" fill="none" stroke="#104b36" strokeWidth="2.3"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        className="size-[clamp(3.25rem,16vw,4.5rem)] shrink-0 rounded-2xl bg-[#eaf7ee] p-1.5 sm:size-[4.5rem]"
      >
        {drawings[benefit.icon]}
      </svg>
      <div>
        <h3 className="font-bold leading-snug tracking-tight text-[#12271b] sm:text-lg">{benefit.title}</h3>
        <p className="mt-1 text-sm leading-snug text-[#485b50] sm:leading-relaxed">{benefit.description}</p>
      </div>
    </article>
  );
}
