import { Footer, Header } from "./Chrome";
import { UPDATED } from "./site";

export type Section = { h: string; p: string[] };

export default function Legal({ titleEn, titleAr, en, ar }: { titleEn: string; titleAr: string; en: Section[]; ar: Section[] }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#030712] font-sans text-white">
      <Header lang="en" />
      <main className="mx-auto w-full max-w-3xl px-6 py-14">
        <article lang="en">
          <h1 className="text-3xl font-bold">{titleEn}</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {UPDATED}</p>
          {en.map((s) => (
            <section key={s.h} className="mt-8">
              <h2 className="text-xl font-semibold text-emerald-400">{s.h}</h2>
              {s.p.map((x) => <p key={x} className="mt-3 leading-relaxed text-slate-300">{x}</p>)}
            </section>
          ))}
        </article>
        <hr className="my-14 border-white/10" />
        <article lang="ar" dir="rtl">
          <h1 className="text-3xl font-bold">{titleAr}</h1>
          <p className="mt-2 text-sm text-slate-500">آخر تحديث: ٢٩ ديسمبر ٢٠٢٦</p>
          {ar.map((s) => (
            <section key={s.h} className="mt-8">
              <h2 className="text-xl font-semibold text-emerald-400">{s.h}</h2>
              {s.p.map((x) => <p key={x} className="mt-3 leading-relaxed text-slate-300">{x}</p>)}
            </section>
          ))}
        </article>
      </main>
      <Footer lang="en" />
    </div>
  );
}
