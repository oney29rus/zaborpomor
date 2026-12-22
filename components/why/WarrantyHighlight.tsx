import Image from "next/image";
import { WORK_IMAGES, WORK_IMAGE_ALTS } from "@/lib/works/assets";

export function WarrantyHighlight() {
  return (
    <article className="relative isolate flex min-h-56 flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-[#092e22] p-5 text-white sm:min-h-72 sm:p-7 lg:rounded-3xl">
      <Image
        src={WORK_IMAGES.metallSntUyma}
        alt={WORK_IMAGE_ALTS.metallSntUyma}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="-z-20 object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(4,26,19,.05)_0%,rgba(4,26,19,.16)_25%,rgba(4,26,19,.92)_76%,#041a13_100%)]" />
      <h3 className="flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-[#106637]">
        <svg width="21" height="23" viewBox="0 0 24 26" fill="none" aria-hidden="true">
          <path d="M12 1 22 5v7q0 8-10 13Q2 20 2 12V5Z" fill="currentColor"/>
          <path d="m7 12 3.5 3.5L17 9" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Гарантия на монтаж
      </h3>
      <div>
        <p className="flex items-baseline gap-2.5 font-bold tracking-tight">
          <span className="text-5xl leading-none sm:text-6xl">24</span>
          <span className="text-2xl sm:text-3xl">месяца</span>
        </p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/95 sm:text-base">
          Если за это время обнаружится недостаток в нашей работе, мы его устраним.
        </p>
      </div>
    </article>
  );
}
