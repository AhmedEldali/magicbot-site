import { Footer, Header, type Lang } from "./Chrome";
import { COMPANY, LINKS } from "./site";

const C = {
  en: {
    badge: "IT consultancy · Abu Dhabi",
    hello: "Hi, I'm Elyassi — Magicbot's assistant.",
    videoLabel: "Elyassi, the Magicbot assistant, typing on a keyboard",
    title1: "We automate how your business",
    title2: "serves its customers.",
    lead: `${COMPANY.legalEn} helps businesses and service centers in the UAE handle customer requests with AI — on the messaging channels their customers already use.`,
    ctaMail: "Email us",
    ctaBot: "Open the Magicbot services bot",
    servicesTitle: "What we do",
    services: [
      {
        icon: "🧭",
        name: "IT consultancy",
        desc: "We study how your requests, documents and approvals flow today, then design and build the automation that fits — channels, integrations and AI models included.",
      },
      {
        icon: "💬",
        name: "AI messaging automation",
        desc: "An AI assistant that answers customer questions, collects details and documents, and hands the conversation to your team when a person is needed. Available on Telegram; WhatsApp is being rolled out.",
      },
      {
        icon: "🏢",
        name: "Magicbot Unified Operations Platform",
        desc: "For typing and government-services centers: customers find an approved center near them, open a request with their documents and follow its status, while the center manages every request from one dashboard.",
      },
    ],
    platformTitle: "For service centers",
    platformText: "The center provides the service. Magicbot is the platform that connects customers to approved centers and helps manage and track each request.",
    platformSteps: ["Customer chooses a service in the Magicbot bot", "An approved center nearby is shown", "The request and documents reach the center", "The customer follows the status until it is done"],
    platformCta: "Register your center",
    platformNote: "Free trial for centers. Pricing on request.",
    principlesTitle: "How we work",
    principles: [
      "Documents are requested only after a center accepts the request, and only those the service needs.",
      "Customers always see which center provides the service and how to reach it.",
      "No payment is taken by the platform from customers; customers pay the center as usual.",
    ],
    contactTitle: "Talk to us",
    contactText: "Tell us about your business and the requests you handle. We reply by email within one working day.",
  },
  ar: {
    badge: "استشارات تقنية المعلومات · أبوظبي",
    hello: "أهلاً، أنا إلياسي، مساعد Magicbot.",
    videoLabel: "إلياسي، مساعد Magicbot، يكتب على لوحة المفاتيح",
    title1: "نؤتمت طريقة خدمة",
    title2: "نشاطك لعملائه.",
    lead: `${COMPANY.legalAr} تساعد الشركات ومراكز الخدمات في الإمارات على إدارة طلبات عملائها بالذكاء الاصطناعي، عبر تطبيقات المراسلة التي يستخدمها عملاؤها أصلاً.`,
    ctaMail: "راسلنا بالبريد",
    ctaBot: "افتح بوت Magicbot للخدمات",
    servicesTitle: "خدماتنا",
    services: [
      {
        icon: "🧭",
        name: "الاستشارات التقنية",
        desc: "ندرس كيف تسير الطلبات والمستندات والموافقات في نشاطك اليوم، ثم نصمّم ونبني الأتمتة المناسبة له، بما فيها القنوات والربط ونماذج الذكاء الاصطناعي.",
      },
      {
        icon: "💬",
        name: "أتمتة المراسلة بالذكاء الاصطناعي",
        desc: "مساعد ذكي يجيب أسئلة العملاء ويجمع البيانات والمستندات، ويحوّل المحادثة إلى فريقك حين يلزم تدخّل شخص. متاح على تيليجرام، وواتساب قريباً.",
      },
      {
        icon: "🏢",
        name: "منصة ماجيك بوت للعمليات الموحدة",
        desc: "لمراكز الطباعة والخدمات الحكومية: يجد العميل مركزاً معتمداً قريباً منه، ويفتح طلبه مع مستنداته ويتابع حالته، بينما يدير المركز كل الطلبات من لوحة واحدة.",
      },
    ],
    platformTitle: "لمراكز الخدمات",
    platformText: "المركز هو مقدّم الخدمة. وMagicbot هي المنصة التي توصل العملاء إلى المراكز المعتمدة وتساعد في إدارة كل طلب ومتابعته.",
    platformSteps: ["يختار العميل الخدمة في بوت Magicbot", "يظهر له مركز معتمد قريب منه", "يصل الطلب ومستنداته إلى المركز", "يتابع العميل حالة طلبه حتى يكتمل"],
    platformCta: "سجّل مركزك",
    platformNote: "تجربة مجانية للمراكز. الأسعار عند الطلب.",
    principlesTitle: "كيف نعمل",
    principles: [
      "لا تُطلب المستندات إلا بعد أن يقبل المركز الطلب، ولا يُطلب منها إلا ما تحتاجه الخدمة.",
      "يرى العميل دائماً أي مركز يقدّم الخدمة وكيف يتواصل معه.",
      "المنصة لا تأخذ أي مبلغ من العملاء؛ العميل يدفع للمركز كالمعتاد.",
    ],
    contactTitle: "تواصل معنا",
    contactText: "أخبرنا عن نشاطك والطلبات التي تتعامل معها. نرد بالبريد خلال يوم عمل واحد.",
  },
};

export default function Home({ lang }: { lang: Lang }) {
  const c = C[lang];
  return (
    <div dir={lang === "ar" ? "rtl" : "ltr"} lang={lang} className="flex min-h-screen flex-col bg-[#030712] font-sans text-white">
      <Header lang={lang} />
      <main>
        <section className="bg-[#f7e8d1] text-[#0b1220]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
            <div className="text-center md:text-start">
              <div className="mb-5 inline-flex rounded-full bg-[#0b1220] px-4 py-2 text-sm text-emerald-400">{c.badge}</div>
              <p className="mb-3 text-lg font-semibold text-emerald-700">{c.hello}</p>
              <h1 className="text-4xl font-bold leading-tight md:text-5xl">
                {c.title1} <span className="text-emerald-700">{c.title2}</span>
              </h1>
              <p className="mt-6 text-lg text-[#334155]">{c.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row md:justify-start sm:justify-center">
                <a href={LINKS.email} className="rounded-xl bg-[#0b1220] px-6 py-3 text-center font-semibold text-white hover:bg-black">{c.ctaMail}</a>
                <a href={LINKS.telegramPlatform} className="rounded-xl border border-[#0b1220]/30 px-6 py-3 text-center font-semibold hover:border-emerald-700">{c.ctaBot}</a>
              </div>
            </div>
            <div className="flex justify-center">
              <video
                className="w-64 rounded-3xl shadow-2xl shadow-[#0b1220]/20 md:w-80"
                src="/media/elyassi.mp4"
                poster="/media/elyassi-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label={c.videoLabel}
              />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="mb-8 text-center text-3xl font-bold">{c.servicesTitle}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {c.services.map((s) => (
              <div key={s.name} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="text-3xl">{s.icon}</div>
                <h3 className="mt-4 text-xl font-semibold">{s.name}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-8 md:p-12">
            <h2 className="text-3xl font-bold">{c.platformTitle}</h2>
            <p className="mt-4 max-w-3xl text-slate-300">{c.platformText}</p>
            <ol className="mt-8 grid gap-4 md:grid-cols-4">
              {c.platformSteps.map((s, i) => (
                <li key={s} className="rounded-xl bg-black/30 p-4">
                  <span className="text-sm font-bold text-emerald-400">0{i + 1}</span>
                  <p className="mt-2 text-sm text-slate-200">{s}</p>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col items-start gap-2">
              <a href={LINKS.centerSignup} className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400">{c.platformCta}</a>
              <p className="text-sm text-slate-400">{c.platformNote}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="mb-6 text-3xl font-bold">{c.principlesTitle}</h2>
          <ul className="space-y-3">
            {c.principles.map((p) => (
              <li key={p} className="flex gap-3 text-slate-300"><span className="text-emerald-400">✓</span><span>{p}</span></li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20 pt-12 text-center">
          <h2 className="text-3xl font-bold">{c.contactTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-400">{c.contactText}</p>
          <a href={LINKS.email} className="mt-8 inline-block rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black hover:bg-emerald-400">{COMPANY.email}</a>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
