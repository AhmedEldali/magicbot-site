import type { Metadata } from "next";
import { Footer, Header } from "../Chrome";
import { LINKS } from "../site";

export const metadata: Metadata = {
  title: "For service centers | Magicbot",
  description: "Magicbot Unified Operations: customers find your center, send their request with consent, and follow it until it is done. All requests in one dashboard.",
};

type Copy = {
  title: string; lead: string; how: string; steps: string[]; get: string; gets: string[];
  pricing: string; plans: { h: string; p: string }[]; join: string; joinSteps: string[]; cta: string; bot: string; waBot: string;
  login: string; haveAccount: string; newCenter: string;
};

const AR: Copy = {
  title: "منصة ماجيك بوت للعمليات الموحدة",
  lead: "عملاء يصلون إلى مركزك، وطلباتهم مرتّبة في لوحة واحدة، ويتابعونها حتى تكتمل.",
  how: "كيف تعمل",
  steps: [
    "العميل يختار الخدمة التي يحتاجها من بوت Magicbot.",
    "يرى المراكز المعتمدة القريبة منه، ومنها مركزك.",
    "يرسل طلبه إلى مركزك بعد موافقته على مشاركة بياناته معك.",
    "يتابع حالة طلبه، وأنت تحدّثها من لوحتك.",
  ],
  get: "ما يحصل عليه مركزك",
  gets: [
    "لوحة طلبات واحدة: كل طلب بحالته وسجلّه وبيانات العميل.",
    "عملاء من واتساب وتيليجرام.",
    "إشعار لك عند وصول كل طلب جديد.",
    "بوت باسم مركزك يستقبل عملاءك مباشرة.",
  ],
  pricing: "تجربة مجانية الآن",
  plans: [
    { h: "بلا رسوم خلال التجربة", p: "سجّل مركزك واستقبل طلبات العملاء مجاناً خلال فترة التجربة." },
    { h: "لا رسوم دون علمك", p: "سنعلن الاشتراك لاحقاً، ونبلغك بالسعر قبل أي رسوم. ولك أن تقرر بعدها هل تستمر." },
  ],
  join: "كيف تسجّل مركزك",
  joinSteps: [
    "املأ نموذج التسجيل ببيانات المركز والرخصة.",
    "يراجع فريق Magicbot الطلب ويعتمد المركز.",
    "أنشئ بوت تيليجرام لمركزك من @BotFather، وألصق رمزه في لوحتك.",
    "أضف خدماتك وساعات العمل وموقعك، وابدأ باستقبال الطلبات.",
  ],
  cta: "سجّل مركزك",
  login: "دخول المراكز",
  haveAccount: "لديك حساب؟ ادخل إلى لوحة مركزك",
  newCenter: "مركز جديد؟ أنشئ حساباً",
  bot: "اطلب خدمة عبر تيليجرام",
  waBot: "اطلب خدمة عبر واتساب",
};

const EN: Copy = {
  title: "Magicbot Unified Operations",
  lead: "Customers reach your center, their requests sit in one dashboard, and they follow them until they are done.",
  how: "How it works",
  steps: [
    "The customer picks the service they need in the Magicbot bot.",
    "They see approved centers near them, including yours.",
    "They send their request to your center after agreeing to share their details with you.",
    "They follow its status, and you update it from your dashboard.",
  ],
  get: "What your center gets",
  gets: [
    "One requests dashboard: each request with its status, history and customer details.",
    "Customers from WhatsApp and Telegram.",
    "A notice to you for every new request.",
    "A bot with your center's name that receives your customers directly.",
  ],
  pricing: "Free trial now",
  plans: [
    { h: "No fees during the trial", p: "Register your center and receive customer requests for free during the trial." },
    { h: "No fees without notice", p: "We will announce a subscription later and tell you the price before any fee. Then you decide whether to continue." },
  ],
  join: "How to register your center",
  joinSteps: [
    "Fill in the registration form with your center and licence details.",
    "The Magicbot team reviews it and approves the center.",
    "Create a Telegram bot for your center with @BotFather and paste its token in your dashboard.",
    "Add your services, working hours and location, and start receiving requests.",
  ],
  cta: "Register your center",
  login: "Center login",
  haveAccount: "Have an account? Log in to your dashboard",
  newCenter: "New center? Create an account",
  bot: "Request a service on Telegram",
  waBot: "Request a service on WhatsApp",
};

function Block({ c, lang }: { c: Copy; lang: "ar" | "en" }) {
  const h2 = "mt-12 text-2xl font-semibold text-emerald-400";
  return (
    <article lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <h1 className="text-3xl font-bold leading-tight md:text-4xl">{c.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-300">{c.lead}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={LINKS.centerLogin} className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black hover:bg-emerald-400">{c.login}</a>
        <a href={LINKS.centerSignup} className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:border-white">{c.newCenter}</a>
        <a href={LINKS.whatsappPlatform} className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:border-white">{c.waBot}</a>
        <a href={LINKS.telegramPlatform} className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:border-white">{c.bot}</a>
      </div>

      <h2 className={h2}>{c.how}</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {c.steps.map((s, i) => (
          <li key={s} className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed text-slate-200">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-black">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <h2 className={h2}>{c.get}</h2>
      <ul className="mt-4 space-y-2">
        {c.gets.map((g) => <li key={g} className="leading-relaxed text-slate-300">• {g}</li>)}
      </ul>

      <h2 className={h2}>{c.pricing}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {c.plans.map((p) => (
          <div key={p.h} className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">{p.h}</h3>
            <p className="mt-2 leading-relaxed text-slate-300">{p.p}</p>
          </div>
        ))}
      </div>

      <h2 className={h2}>{c.join}</h2>
      <ol className="mt-4 space-y-2">
        {c.joinSteps.map((s, i) => <li key={s} className="leading-relaxed text-slate-300">{i + 1}. {s}</li>)}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href={LINKS.centerSignup} className="inline-block rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-black hover:bg-emerald-400">{c.cta}</a>
        <a href={LINKS.centerLogin} className="underline underline-offset-4 hover:text-white">{c.haveAccount}</a>
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[#030712] font-sans text-white">
      <Header lang="ar" />
      <main className="mx-auto w-full max-w-4xl px-6 py-14">
        <Block c={AR} lang="ar" />
        <hr className="my-16 border-white/10" />
        <Block c={EN} lang="en" />
      </main>
      <Footer lang="ar" />
    </div>
  );
}
