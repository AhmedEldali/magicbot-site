import Link from "next/link";
import { COMPANY, LINKS } from "./site";

export type Lang = "en" | "ar";

const T = {
  en: { home: "/", other: "/ar", otherLabel: "العربية", privacy: "Privacy", terms: "Terms", refunds: "Refunds & complaints", deletion: "Delete your data", contact: "Contact us" },
  ar: { home: "/ar", other: "/", otherLabel: "English", privacy: "الخصوصية", terms: "الشروط", refunds: "الاسترداد والشكاوى", deletion: "حذف البيانات", contact: "تواصل معنا" },
};

export function Header({ lang }: { lang: Lang }) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-[#030712]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" dir="ltr" aria-label="Magicbot" className="inline-flex items-center text-2xl font-bold tracking-tight">
          Magicb
          <img src="/logo-mark.png" alt="o" width={26} height={26} className="mx-[1px] translate-y-[2px] rounded-full bg-[#f4efe4]" />
          t
        </a>
        <nav dir="rtl" className="flex items-center gap-4 whitespace-nowrap text-sm text-slate-300">
          <a href="/" className="hover:text-white">الرئيسية</a>
          <a href="https://w.magicbot.ae/signin.html" className="hover:text-white">دخول</a>
          <a href={LINKS.whatsappPlatform} className="hover:text-white">تواصل</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ar = lang === "ar";
  return (
    <footer className="mt-auto border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 text-sm text-slate-400 md:grid-cols-2">
        <div className="space-y-1">
          <p className="font-semibold text-white">{ar ? COMPANY.legalAr : COMPANY.legalEn}</p>
          <p>{ar ? COMPANY.typeAr : COMPANY.typeEn}</p>
          <p>{ar ? COMPANY.addressAr : COMPANY.addressEn}</p>
          <p>
            <a href={LINKS.whatsappPlatform} dir="ltr" className="text-emerald-400 hover:underline">{COMPANY.whatsapp}</a>
            {" · "}
            <a href={LINKS.email} className="text-emerald-400 hover:underline">{COMPANY.email}</a>
          </p>
        </div>
        <div className="flex flex-wrap content-start gap-x-6 gap-y-2 md:justify-end">
          <Link href="/privacy" className="hover:text-white">{t.privacy}</Link>
          <Link href="/terms" className="hover:text-white">{t.terms}</Link>
          <Link href="/refunds" className="hover:text-white">{t.refunds}</Link>
          <Link href="/delete-data" className="hover:text-white">{t.deletion}</Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-slate-500">
        © 2026 {ar ? COMPANY.legalAr : COMPANY.legalEn}
      </p>
    </footer>
  );
}
