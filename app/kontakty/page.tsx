import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FinalCtaSection } from "@/components/cta/FinalCtaSection";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { SECTION_CONTAINER } from "@/lib/section-styles";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Контакты и запись на замер забора в Архангельске и области",
  description: `Позвоните ${PHONE} или напишите в ВК. Бесплатный замер забора в Архангельске, Северодвинске и Новодвинске. Привезём образцы и уточним комплектацию.`,
  path: "/kontakty",
});

export default function Contacts() {
  return <>
    <Header />
    <main>
      <div className={`${SECTION_CONTAINER} py-9 sm:py-16`}>
        <Link className="font-medium text-accent-text" href="/">← На главную</Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Контакты «Заборов Поморья»</h1>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6">
            <h2 className="mb-3 text-lg font-semibold">Позвонить или написать</h2>
            <a className="block text-2xl font-bold text-accent-text" href={PHONE_HREF}>{PHONE}</a>
            <a className="mt-4 inline-block rounded-xl bg-[#11783f] px-5 py-3 font-semibold text-white" href="https://vk.me/zaborpomor">Написать ВКонтакте</a>
            <p className="mt-4">Для предварительной оценки укажите населённый пункт, примерную длину и высоту забора. Если нужны ворота, добавьте ширину въезда.</p>
          </div>
          <div className="rounded-2xl bg-[#eff6ef] p-6">
            <h2 className="text-lg font-semibold">Где работаем</h2>
            <p className="mt-3">Архангельск, Северодвинск, Новодвинск, Холмогоры и Приморский район. Для выезда в СНТ сообщите его название и ближайший населённый пункт.</p>
            <p className="mt-3">На бесплатном замере специалист покажет образцы и уточнит размеры, расположение калитки и ворот.</p>
            <Link href="/raboty" className="mt-4 inline-block font-semibold text-accent-text">Посмотреть наши работы →</Link>
          </div>
        </div>
      </div>
      <div id="zamer" className="scroll-mt-20">
        <FinalCtaSection title="Записаться на бесплатный замер" description="Оставьте телефон. Перезвоним, чтобы согласовать день и время выезда." submitLabel="Заказать звонок" />
      </div>
    </main>
    <Footer />
  </>;
}
