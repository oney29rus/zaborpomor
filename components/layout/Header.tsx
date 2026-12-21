import Image from "next/image";
import Link from "next/link";
import { HeaderCalculatorCta } from "@/components/layout/HeaderCalculatorCta";
import { MobileMenu } from "@/components/layout/MobileMenu";
import {
  NAV_LINKS,
  PHONE,
  PHONE_HREF,
  SITE_NAME,
  SITE_LOGO_ALT,
  SITE_LOGO_SRC,
} from "@/lib/constants";

export function Header({ home = false }: { home?: boolean } = {}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className={`mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] ${home ? "lg:gap-5" : "lg:grid lg:grid-cols-[1fr_auto_1fr] lg:justify-normal"}`}>
        <Link
          href="/"
          className="inline-flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="inline-flex h-12 items-center overflow-visible lg:h-[56px]">
            <Image
              src={SITE_LOGO_SRC}
              alt={home ? "" : SITE_LOGO_ALT}
              width={512}
              height={512}
              priority
              className="h-[110%] w-auto max-w-none object-contain object-left lg:h-[118%]"
              sizes="(max-width: 1024px) 54px, 66px"
            />
          </span>
          {home && (
            <span className="ml-1.5 text-[clamp(0.875rem,4.6vw,1.25rem)] max-[350px]:ml-0.5 font-bold tracking-tight text-[#12271b]">
              {SITE_NAME}
            </span>
          )}
        </Link>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center justify-center gap-4 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[0.9375rem] font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 lg:gap-5">
          <a
            href={PHONE_HREF}
            aria-label={`Позвонить ${PHONE}`}
            className={`whitespace-nowrap font-semibold transition-colors hover:text-accent lg:inline-flex lg:items-center lg:gap-2 ${home ? "inline-flex size-11 items-center justify-center rounded-xl bg-green-background text-accent-text lg:w-auto lg:bg-transparent lg:text-foreground" : "hidden text-[0.9375rem] text-foreground"}`}
          >
            {home && (
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 3H4C0 4 5 20 18 21q3 0 3-3v-2l-5-2-2 2q-5-2-6-6l2-2z" />
              </svg>
            )}
            <span className="hidden lg:inline">{PHONE}</span>
          </a>
          {!home && (
            <HeaderCalculatorCta className="hidden min-h-11 px-5 py-2.5 text-sm lg:inline-flex" />
          )}
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
