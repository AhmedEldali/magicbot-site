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
          <a href={LINKS.email} className="hover:text-white">تواصل</a>
        </nav>
      </div>
    </header>
  );
}

// Licence and registry numbers stay on one line and read left-to-right inside Arabic text.
function Numbers({ text }: { text: string }) {
  return (
    <>
      {text.split(/([A-Z]{2}-\d+|\d{5,})/).map((part, i) =>
        i % 2 ? <span key={i} dir="ltr" className="whitespace-nowrap">{part}</span> : part)}
    </>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ar = lang === "ar";
  return (
    <footer dir={ar ? "rtl" : "ltr"} className="mt-auto border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 text-sm text-slate-400 md:grid-cols-2">
        <div className="space-y-1">
          <p className="font-semibold text-white">{ar ? COMPANY.legalAr : COMPANY.legalEn}</p>
          <p><Numbers text={ar ? COMPANY.typeAr : COMPANY.typeEn} /></p>
          <p>{ar ? COMPANY.addressAr : COMPANY.addressEn}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            <span className="font-semibold text-white">{ar ? "اطلب خدمة:" : "Request a service:"}</span>
            <a href={LINKS.whatsappPlatform} aria-label={ar ? "اطلب خدمة عبر واتساب" : "Request a service on WhatsApp"}
               className="inline-flex items-center gap-2 rounded-full bg-[#128c7e] px-4 py-1.5 font-semibold text-white hover:bg-[#0f7a6e]">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.9-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
              {ar ? "واتساب" : "WhatsApp"}
            </a>
            <a href={LINKS.telegramPlatform} aria-label={ar ? "اطلب خدمة عبر تيليجرام" : "Request a service on Telegram"}
               className="inline-flex items-center gap-2 rounded-full bg-[#229ed9] px-4 py-1.5 font-semibold text-white hover:bg-[#1c8bc0]">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13l-4.8-1.5c-1-.3-1-1 .2-1.5L20.5 2.9c.9-.3 1.6.2 1.4 1.4z" /></svg>
              {ar ? "تيليجرام" : "Telegram"}
            </a>
            <a href={LINKS.email} dir="ltr" className="text-emerald-400 hover:underline">{COMPANY.email}</a>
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
