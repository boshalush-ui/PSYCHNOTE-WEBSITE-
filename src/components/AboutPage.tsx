import { useApp } from "../contexts/LanguageContext";
import { PSYCHMAP_CREDITS } from "../data/psychmapData";
import { CihanLogo } from "./Navbar";
import { PsychNoteLogo } from "./PsychNoteLogo";

export function AboutPage() {
  const { pick, t, language } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href="https://duhokcihan.edu.krd/ar"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 rounded-xl border border-slate-200 hover:opacity-90 transition-opacity"
          >
            <CihanLogo className="h-14 sm:h-16 w-auto" />
          </a>
          <div className="hidden sm:block w-px h-12 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
          <div className="bg-white p-2 rounded-xl border border-slate-200">
            <PsychNoteLogo className="h-16 sm:h-20 w-auto rounded" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2340] dark:text-white">
            PSYCH<span className="text-[#0E7490] dark:text-teal-400">NOTE</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.brandSlogan}
          </p>
        </div>
      </div>

      {/* Mission & Affiliation */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-5">
        <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-[#0B2340] dark:text-white">
            {pick({
              ar: "لماذا هذا الموقع؟",
              en: "Why PSYCHNOTE?",
              ku: "بۆچی ئەڤ پلاتفۆرمە؟",
            })}
          </h2>
          <p className="text-xs text-[#0E7490] dark:text-teal-400 font-medium mt-1">
            {pick({
              ar: "جامعة جيهان دهوك — قسم التربية العامة / علم النفس",
              en: "Cihan University Duhok — General Education / Psychology",
              ku: "زانکۆیا جیهان دهۆک — بەشی پەروەردا گشتی / دەروونناسی",
            })}
          </p>
        </div>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          {pick({
            ar: "أنشأت هذا الموقع بصفتي طالباً في قسم علم النفس، بهدف نشر الوعي بالصحة النفسية وتقديم محتوى نفسي مبسّط وعلمي بثلاث لغات (العربية، الإنجليزية، والكوردية البادينية) يساعد على فهم المشاعر والتعامل مع الضغوط اليومية، إلى جانب دليل PSYCHMAP للوصول إلى المختصين والخدمات في دهوك وإقليم كوردستان.",
            en: "I built PSYCHNOTE as a Psychology student to promote mental health literacy, reduce stigma, and offer accessible trilingual (Arabic, English, Kurdish Badini) educational content alongside PSYCHMAP's verified local directory in Duhok and the Kurdistan Region.",
            ku: "ئەڤ پلاتفۆرمە من وەک قوتابیێ بەشێ دەروونناسیێ دروست کریە دا هۆشیاریا ساخلەمیا دەروونی بەلاڤ بکەین و زانیاریێن زانستی ب سێ زمانان (عەرەبی، ئینگلیزی، و کوردی بادینی) پێشکێش بکەین دگەل ڕێبەرا PSYCHMAP بۆ خزمەتێن دەروونی ل دهۆکێ.",
          })}
        </p>
      </section>

      {/* Developer & Social Accounts */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0D1830] border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#0B2340] dark:bg-[#0E7490] rounded-full flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-xl">K</span>
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0B2340] dark:text-white" dir="ltr">
              KOSRAT A. JOQI
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {pick({
                ar: "طالب علم النفس — جامعة جيهان دهوك",
                en: "Psychology Student — Cihan University Duhok",
                ku: "قوتابیێ دەروونناسیێ — زانکۆیا جیهان دهۆک",
              })}
            </p>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-4">
          <li>
            •{" "}
            {pick({
              ar: "مهتم بنشر الوعي النفسي وتبسيط المفاهيم العلمية للجميع.",
              en: "Dedicated to making accurate mental health knowledge accessible.",
              ku: "گرنگیدەر ب هۆشیاریا دەروونی و سادەکرنا زانستی.",
            })}
          </li>
          <li>
            •{" "}
            {pick({
              ar: "مؤمن بأهمية الصحة النفسية وضرورة توفير الدعم الأولي الموثوق.",
              en: "Committed to reducing stigma and supporting informed care.",
              ku: "باوەر ب گرنگیا ساخلەمیا دەروونی و پشتەڤانیا هەمیا هەیە.",
            })}
          </li>
          <li>
            •{" "}
            {pick({
              ar: "هدفي مساعدة الأشخاص على فهم مشاعرهم والتعامل معها بطريقة صحية.",
              en: "Helping individuals understand and navigate emotions healthily.",
              ku: "ئارمانج هاریکاریکرنا خەلکی یە بۆ تێگەهشتن و رێڤەبرنا هەستان.",
            })}
          </li>
        </ul>

        <div className="grid sm:grid-cols-2 gap-3 pt-2">
          <a
            href="https://www.instagram.com/k0srat1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0E7490] transition-colors"
          >
            <div>
              <div className="text-sm font-bold text-[#0B2340] dark:text-white">Instagram</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {pick({
                  ar: "نصائح يومية للصحة النفسية",
                  en: "Daily mental health tips",
                  ku: "ئامۆژگاریێن ڕۆژانە",
                })}
              </div>
            </div>
            <span className="font-mono text-sm font-semibold text-[#0E7490] dark:text-teal-400" dir="ltr">
              @k0srat1
            </span>
          </a>

          <a
            href="https://t.me/ETUU4"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0E7490] transition-colors"
          >
            <div>
              <div className="text-sm font-bold text-[#0B2340] dark:text-white">Telegram</div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {pick({
                  ar: "للتواصل المباشر والاستفسارات",
                  en: "Direct contact & inquiries",
                  ku: "پەیوەندیا ڕاستەوخو",
                })}
              </div>
            </div>
            <span className="font-mono text-sm font-semibold text-[#0E7490] dark:text-teal-400" dir="ltr">
              @ETUU4
            </span>
          </a>
        </div>
      </section>

      {/* PSYCHMAP Source Credits */}
      <section className="p-6 rounded-2xl bg-slate-100/70 dark:bg-[#0D1830]/60 border border-slate-200/80 dark:border-slate-800 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        <h2 className="font-bold text-[#0B2340] dark:text-white text-sm">
          {pick({
            ar: "توثيق دليل PSYCHMAP المطبوع (دهوك)",
            en: "PSYCHMAP Source Directory Credits (Duhok)",
            ku: "ئاماژەدان ب سەرچاوێ لیستا PSYCHMAP (دهۆک)",
          })}
        </h2>
        <p>
          {pick({ ar: "بإشراف", en: "Supervised by", ku: "ب سەرپەرشتیا" })}:{" "}
          <strong>{PSYCHMAP_CREDITS.supervisor[language]}</strong>
        </p>
        <p>
          {pick({ ar: "إعداد", en: "Prepared by", ku: "ئامادەکرن" })}:{" "}
          {PSYCHMAP_CREDITS.preparers.map((p) => p[language]).join(" · ")}
        </p>
      </section>

      <p className="text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed">
        {t.hero.disclaimer}
      </p>
    </div>
  );
}
