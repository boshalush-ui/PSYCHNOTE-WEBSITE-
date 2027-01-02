import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardCheck,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Home,
  MapPin,
  Smile,
  Sparkles,
  Stethoscope,
  Wrench,
} from "lucide-react";
import { useApp } from "../contexts/LanguageContext";
import {
  ALL_DISORDER_CATEGORIES,
  TOTAL_DISORDER_COUNT,
} from "../data/disordersMerged";
import { CLINICAL_SCALES } from "../data/scalesData";
import { PSYCHMAP_ENTRIES } from "../data/psychmapData";
import {
  ARTICLES_DATA,
  DAILY_FACTS_TRILINGUAL,
  DICTIONARY_TERMS,
  THEORIES_DATA,
} from "../data/psychologyData";
import { CihanLogo, RouteId } from "./Navbar";
import { PsychNoteLogo } from "./PsychNoteLogo";
import { NeuralCanvas } from "./motion/NeuralCanvas";
import {
  AnimatedStat,
  EASE_OUT_EXPO,
  RevealBlock,
  SpotlightSurface,
} from "./motion/MotionPrimitives";
import { DailyTipBanner } from "./DailyTipBanner";

import heroNeuralAtlas from "../assets/images/hero_neural_atlas_1798857794436.jpg";
import brainLabImg from "../assets/images/editorial_brain_lab_1798857794356.jpg";
import clinicalScalesImg from "../assets/images/editorial_clinical_scales_1798857795781.jpg";
import homeCalmImg from "../assets/images/editorial_home_calm_1798857795543.jpg";

interface HomePageProps {
  onNavigate: (route: RouteId) => void;
  onOpenDailyTip: () => void;
  dailyTipActive?: boolean;
}

export function HomePage({
  onNavigate,
  onOpenDailyTip,
  dailyTipActive = false,
}: HomePageProps) {
  const { language, pick, t } = useApp();

  const careServices: {
    index: string;
    id: RouteId;
    Icon: typeof Smile;
    desc: { ar: string; en: string; ku: string };
  }[] = [
    {
      index: "01.",
      id: "mood",
      Icon: Smile,
      desc: {
        ar: "سجل يومي للمزاج مع تقويم وإحصاءات خاصة على جهازك.",
        en: "Daily mood log, calendar, and private visual trends.",
        ku: "تۆمارکرنا مەزاجێ ڕۆژانە و ڕۆژمێرا تایبەت.",
      },
    },
    {
      index: "02.",
      id: "emergency",
      Icon: HeartPulse,
      desc: {
        ar: "إرشاد فوري للتوتر ونوبات القلق مع تمرين تنفس متزامن.",
        en: "Immediate grounding and paced breathing exercises.",
        ku: "ڕێبەرا دەستبجێ بۆ دوودلی و ڕاهێنانێن هەناسێ.",
      },
    },
    {
      index: "03.",
      id: "assessment",
      Icon: ClipboardCheck,
      desc: {
        ar: "8 مقاييس معتمدة (GAD-7، PHQ-9، PSS-10، ISI-7...) تحسب فوراً.",
        en: "8 validated scales with exact real-time scoring math.",
        ku: "٨ پیڤەرێن زانستی کو د هەمان چرکێ دا دهژمێرن.",
      },
    },
    {
      index: "04.",
      id: "prevention",
      Icon: Home,
      desc: {
        ar: "خطة يومية من 6 ركائز موثقة للوقاية النفسية من المنزل.",
        en: "6 evidence-based daily habits for home mental prevention.",
        ku: "٦ بنەمایێن زانستی بۆ خۆپاراستنا دەروونی ل مالێ.",
      },
    },
  ];

  const scientificHub: {
    id: RouteId;
    Icon: typeof Brain;
    desc: { ar: string; en: string; ku: string };
  }[] = [
    {
      id: "brain",
      Icon: Brain,
      desc: { ar: "تشريح الدماغ والفصوص والذاكرة", en: "Interactive lobes & memory", ku: "بەشێن مێشکی و بیر" },
    },
    {
      id: "disorders",
      Icon: Activity,
      desc: {
        ar: `${ALL_DISORDER_CATEGORIES.length} تصنيفات و${TOTAL_DISORDER_COUNT} موضوعاً علمياً`,
        en: `${ALL_DISORDER_CATEGORIES.length} categories, ${TOTAL_DISORDER_COUNT} topics`,
        ku: `${ALL_DISORDER_CATEGORIES.length} بەش و ${TOTAL_DISORDER_COUNT} بابەت`,
      },
    },
    {
      id: "theories",
      Icon: BookOpen,
      desc: { ar: "أبرز مدارس ونظريات علم النفس", en: "Foundational theories & CBT", ku: "تیۆریێن سەرەکی" },
    },
    {
      id: "experiments",
      Icon: FlaskConical,
      desc: { ar: "4 تجارب معرفية تفاعلية", en: "4 interactive cognitive labs", ku: "٤ ئەزموونێن کارلێکەر" },
    },
    {
      id: "science",
      Icon: Sparkles,
      desc: { ar: "تدقيق علمي للخرافات الشائعة", en: "Fact-checking common myths", ku: "پشکنینا زانستی" },
    },
    {
      id: "dictionary",
      Icon: Compass,
      desc: { ar: "قاموس مصطلحات بثلاث لغات", en: "Trilingual clinical glossary", ku: "فەرهەنگا سێ زمان" },
    },
    {
      id: "student",
      Icon: GraduationCap,
      desc: { ar: "قلق الامتحان ومؤقت بومودورو", en: "Exam anxiety & Pomodoro", ku: "تاقیکرن و پۆمۆدۆرۆ" },
    },
    {
      id: "tools",
      Icon: Wrench,
      desc: { ar: "التنهد الفسيولوجي وDBT وACT وCBT", en: "Physiological sigh, DBT, ACT & CBT", ku: "تەکنیکێن نوو یێن زانستی" },
    },
  ];

  const visualSpotlights: {
    id: RouteId;
    img: string;
    alt: string;
    kicker: { ar: string; en: string; ku: string };
    title: { ar: string; en: string; ku: string };
    summary: { ar: string; en: string; ku: string };
    cta: { ar: string; en: string; ku: string };
  }[] = [
    {
      id: "brain",
      img: brainLabImg,
      alt: "Translucent anatomical brain cross-section atlas",
      kicker: {
        ar: `${ALL_DISORDER_CATEGORIES.length} تصنيفات · ${TOTAL_DISORDER_COUNT} اضطراباً`,
        en: `${ALL_DISORDER_CATEGORIES.length} Categories · ${TOTAL_DISORDER_COUNT} Disorders`,
        ku: `${ALL_DISORDER_CATEGORIES.length} بەش · ${TOTAL_DISORDER_COUNT} بابەت`,
      },
      title: {
        ar: "أطلس الدماغ والاضطرابات النفسية",
        en: "Brain Atlas & Disorder Reference",
        ku: "ئەتڵەسا مێشکی و تێکچوونێن دەروونی",
      },
      summary: {
        ar: "استكشف بنية الدماغ وتصفح دليلاً منظماً وفق معايير DSM-5-TR وICD-11.",
        en: "Explore cortical anatomy alongside a structured DSM-5-TR and ICD-11 guide.",
        ku: "بەشێن مێشکی و ڕێبەرا زانستی یا تێکچوونان ب شێوەیەکێ ڕێکخستی.",
      },
      cta: { ar: "استكشف الأطلس", en: "Open Atlas", ku: "ڤەکرنا ئەتڵەسێ" },
    },
    {
      id: "assessment",
      img: clinicalScalesImg,
      alt: "Minimalist research assessment sheets on stone desk",
      kicker: {
        ar: `${CLINICAL_SCALES.length} مقاييس علمية · حساب فوري`,
        en: `${CLINICAL_SCALES.length} Validated Scales · Live Math`,
        ku: `${CLINICAL_SCALES.length} پیڤەرێن زانستی · هژمارتنا ڕاستەوخۆ`,
      },
      title: {
        ar: "مقاييس التقييم الذاتي الدقيقة",
        en: "Real-Time Standardized Scales",
        ku: "پیڤەرێن هەلسەنگاندنێ یێن ورد",
      },
      summary: {
        ar: "GAD-7 وPHQ-9 وPSS-10 وRSES-10 وISI-7 بمعادلات عكس البنود الحقيقية لحظياً.",
        en: "GAD-7, PHQ-9, PSS-10, RSES-10, and ISI-7 computed with exact formulas live.",
        ku: "هەشت پیڤەرێن باوەرپێکری ب هاوکێشێن وان یێن ڕەسەن و د هەمان چرکێ دا.",
      },
      cta: { ar: "ابدأ القياس", en: "Run a Scale", ku: "دەستپێکرن" },
    },
    {
      id: "prevention",
      img: homeCalmImg,
      alt: "Calm sunlit minimalist room for home mental recovery",
      kicker: {
        ar: "6 ركائز يومية · قائمة متابعة خاصة",
        en: "6 Daily Pillars · Private Checklist",
        ku: "٦ بنەما · لیستا تایبەت",
      },
      title: {
        ar: "الوقاية النفسية من المنزل",
        en: "Home Mental Health Prevention",
        ku: "خۆپاراستنا دەروونی ل مالێ",
      },
      summary: {
        ar: "روتين النوم والضوء الصباحي والغذاء والحركة والهدوء الرقمي بدراسات محكّمة.",
        en: "Sleep, morning daylight, nutrition, movement, and calm digital boundaries.",
        ku: "خەو، ڕووناهیا سپێدێ، خوارن، لڤین و سەقامگیریا ڕۆژانە.",
      },
      cta: { ar: "افتح الخطة اليومية", en: "View Routine", ku: "دیتنا بەرنامەی" },
    },
  ];

  const stats: { value: number; label: { ar: string; en: string; ku: string } }[] = [
    { value: 3, label: { ar: "لغات رسمية", en: "Languages", ku: "زمان" } },
    { value: PSYCHMAP_ENTRIES.length, label: { ar: "جهات PSYCHMAP", en: "PSYCHMAP", ku: "PSYCHMAP" } },
    { value: TOTAL_DISORDER_COUNT, label: { ar: "اضطراباً وموضوعاً", en: "Disorders", ku: "تێکچوون" } },
    { value: CLINICAL_SCALES.length, label: { ar: "مقاييس فورية", en: "Live Scales", ku: "پیڤەرێن ڕاستەوخۆ" } },
    { value: THEORIES_DATA.length, label: { ar: "نظريات علمية", en: "Theories", ku: "تیۆری" } },
    { value: DICTIONARY_TERMS.length, label: { ar: "مصطلحاً موثقاً", en: "Terms", ku: "زاراوە" } },
  ];

  const todayFact = DAILY_FACTS_TRILINGUAL[0];

  return (
    <div className="w-full">
      {/* 1. Full-Presence Animated Scientific Editorial Hero */}
      <section className="relative overflow-hidden bg-[#061121] text-white border-b border-slate-800/80">
        {/* Background generated neural atlas artwork */}
        <motion.img
          src={heroNeuralAtlas}
          alt=""
          aria-hidden="true"
          initial={{ scale: 1.05, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.44 }}
          transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured readability scrim + subtle architectural grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#061121]/80 via-[#061121]/65 to-[#061121]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-scientific-grid opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,116,144,0.22),transparent_60%)]"
        />

        {/* Live interactive neural constellation canvas */}
        <NeuralCanvas className="absolute inset-0 w-full h-full opacity-75" nodeCount={38} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-teal-300">
                {t.brandSlogan}
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.2] tracking-tight text-white max-w-2xl"
                style={{ textWrap: "balance" }}
              >
                {t.hero.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate("brain")}
                  className="group relative overflow-hidden w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#0E7490] hover:bg-teal-600 text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-psych-scan"
                  />
                  <span className="relative">{t.hero.primaryCta}</span>
                  <ArrowRight className="relative w-4 h-4 rtl:rotate-180 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </button>
                <button
                  onClick={() => onNavigate("assessment")}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/20 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
                >
                  <ClipboardCheck className="w-4 h-4 text-teal-300 shrink-0" />
                  <span>{t.sections.assessment}</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-400">
                <a
                  href="https://duhokcihan.edu.krd/ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <span className="bg-white rounded p-0.5 shrink-0">
                    <CihanLogo className="h-4 w-auto" />
                  </span>
                  <span>
                    {pick({
                      ar: "جامعة جيهان دهوك",
                      en: "Cihan University Duhok",
                      ku: "زانکۆیا جیهان دهۆک",
                    })}
                  </span>
                </a>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <button
                  onClick={() => onNavigate("about")}
                  className="font-semibold text-slate-200 hover:text-teal-300 transition-colors cursor-pointer"
                  dir="ltr"
                >
                  KOSRAT A. JOQI
                </button>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <button
                  onClick={() => onNavigate("psychmap")}
                  className="hover:text-teal-300 transition-colors cursor-pointer inline-flex items-center gap-1"
                >
                  <MapPin className="w-3.5 h-3.5 text-teal-400" />
                  <span>PSYCHMAP</span>
                </button>
              </div>

              <p className="text-xs text-slate-400/90 leading-relaxed max-w-xl">
                {t.hero.disclaimer}
              </p>
            </motion.div>

            {/* Architectural Brand Emblem Frame */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-sm sm:max-w-md animate-psych-float">
                {/* Subtle offset hairline frame */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2.5 rounded-3xl border border-teal-400/20 pointer-events-none"
                />
                <div className="relative rounded-2xl bg-white p-6 sm:p-8 shadow-2xl shadow-black/40 border border-white/80 flex flex-col items-center gap-4">
                  <PsychNoteLogo className="w-full h-auto max-h-56" />
                  <div className="w-full pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>DSM-5-TR / ICD-11</span>
                    <span dir="ltr">AR · EN · KU</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-24 py-12 sm:py-16">
        {/* 2. Precision Animated Stats Strip */}
        <RevealBlock>
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-slate-200 dark:border-slate-800 py-7 gap-y-6 divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-slate-200 dark:divide-slate-800">
            {stats.map((s) => (
              <div key={s.label.en} className="text-center px-3">
                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#0B2340] dark:text-white tracking-tight">
                  <AnimatedStat value={s.value} />
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1.5">
                  {pick(s.label)}
                </div>
              </div>
            ))}
          </section>
        </RevealBlock>

        {/* 3. Visual Scientific Spotlight Trio (Asymmetric Editorial Gallery) */}
        <section className="space-y-8">
          <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2340] dark:text-white">
                {pick({
                  ar: "منصة علمية مصممة للفهم والتطبيق العملي",
                  en: "Science Built for Understanding and Practice",
                  ku: "زانستێ دەروونناسیێ ب شێوەیەکێ کرداری و ڕێکخستی",
                })}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                {pick({
                  ar: "تصفح أبرز ركائز التطبيق: الدماغ والاضطرابات، المقاييس الفورية، والوقاية اليومية.",
                  en: "Explore our core pillars: brain atlas, validated live scales, and home prevention.",
                  ku: "بەشێن سەرەکی: ئەتڵەسا مێشکی، پیڤەرێن ڕاستەوخۆ، و خۆپاراستن ل مالێ.",
                })}
              </p>
            </div>
          </RevealBlock>

          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            {visualSpotlights.map((card, idx) => (
              <RevealBlock
                key={card.id}
                delay={idx * 0.08}
                className={idx === 0 ? "lg:col-span-6 flex" : "lg:col-span-3 flex"}
              >
                <button
                  onClick={() => onNavigate(card.id)}
                  className="group relative w-full min-h-[300px] sm:min-h-[340px] rounded-2xl overflow-hidden bg-[#061121] border border-slate-200 dark:border-slate-800 text-start cursor-pointer flex flex-col justify-end"
                >
                  <img
                    src={card.img}
                    alt={card.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#061121]/95 via-[#061121]/50 to-[#061121]/10 transition-opacity duration-300 group-hover:via-[#061121]/40"
                  />
                  <div className="relative z-10 p-5 sm:p-6 space-y-2.5 text-white">
                    <div className="text-[11px] font-medium tracking-wide text-teal-300">
                      {pick(card.kicker)}
                    </div>
                    <h3
                      className={`font-extrabold leading-snug tracking-tight ${
                        idx === 0 ? "text-xl sm:text-2xl" : "text-lg"
                      }`}
                    >
                      {pick(card.title)}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200/95 leading-relaxed line-clamp-3">
                      {pick(card.summary)}
                    </p>
                    <div className="pt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 group-hover:text-white transition-colors">
                      <span>{pick(card.cta)}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </div>
                  </div>
                </button>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* 4. Daily Care & Support (Interactive Spotlight Grid) */}
        <section className="space-y-7">
          <RevealBlock className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2340] dark:text-white">
              {pick({
                ar: "الدعم اليومي والعناية الذاتية",
                en: "Daily Support & Self-Help",
                ku: "پشتگیریا ڕۆژانە و خۆپاراستن",
              })}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {pick({
                ar: "أدوات عملية سريعة لمتابعة مزاجك والتعامل مع الضغط اليومي بخصوصية تامة على جهازك.",
                en: "Practical, private tools to track mood, calm anxiety, and build steady routines.",
                ku: "ئامیرێن تایبەت و ب ساناهی بۆ چاڤدێریا مەزاجی و ئارامبوونێ.",
              })}
            </p>
          </RevealBlock>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {careServices.map(({ index, id, Icon, desc }, idx) => (
              <RevealBlock key={id} delay={idx * 0.06} className="flex">
                <SpotlightSurface
                  onClick={() => onNavigate(id)}
                  className="w-full text-start p-6 rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 hover:border-[#0E7490] dark:hover:border-teal-500 cursor-pointer group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                        {index}
                      </span>
                      <Icon className="w-5 h-5 text-[#0E7490] dark:text-teal-400 transition-transform duration-200 group-hover:scale-110" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-bold text-base text-[#0B2340] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-teal-300 transition-colors">
                        {t.sections[id]}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pick(desc)}
                      </p>
                    </div>
                  </div>
                  <div className="pt-5 text-xs font-semibold text-[#0E7490] dark:text-teal-400 inline-flex items-center gap-1.5">
                    <span>{t.common.explore}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </div>
                </SpotlightSurface>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* 5. PSYCHMAP Directory Feature Band */}
        <RevealBlock>
          <section className="rounded-3xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 space-y-8 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-scientific-grid-light dark:bg-scientific-grid opacity-45"
            />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-semibold text-[#0E7490] dark:text-teal-400">
                  {pick({
                    ar: "دهوك وزاخو · خدمات موثقة",
                    en: "Duhok & Zakho · Verified Directory",
                    ku: "دهۆک و زاخۆ · ناڤنیشانێن باوەرپێکری",
                  })}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2340] dark:text-white">
                  {t.homeSections.psychmapTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
                  {t.homeSections.psychmapDesc}
                </p>
              </div>
              <button
                onClick={() => onNavigate("psychmap")}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#0B2340] hover:bg-[#113054] dark:bg-[#0E7490] dark:hover:bg-teal-600 text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
              </button>
            </div>

            <div className="relative z-10 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 pt-6">
              {[PSYCHMAP_ENTRIES[0], PSYCHMAP_ENTRIES[6], PSYCHMAP_ENTRIES[7]].map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => onNavigate("psychmap")}
                  className="text-start py-4 md:py-1 md:px-6 first:md:ps-0 last:md:pe-0 space-y-1.5 cursor-pointer group min-w-0"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {entry.isEmergencyHotline
                      ? language === "ar"
                        ? "خط طوارئ مجاني"
                        : language === "ku"
                        ? "هێلا تەنگاڤیێ"
                        : "Emergency Hotline"
                      : entry.type === "institution"
                      ? language === "ar"
                        ? "خدمة مجانية"
                        : language === "ku"
                        ? "بێ بەرامبەر"
                        : "Free Service"
                      : language === "ar"
                      ? "طبيب مختص"
                      : language === "ku"
                      ? "نۆژدارێ تایبەت"
                      : "Specialist"}{" "}
                    · {pick(entry.city)}
                  </div>
                  <div className="font-bold text-sm text-[#0B2340] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-teal-300 transition-colors flex items-center gap-2">
                    <Stethoscope className="w-4 h-4 text-[#0E7490] dark:text-teal-400 shrink-0" />
                    <span className="truncate">{pick(entry.name)}</span>
                  </div>
                  <div
                    className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300"
                    dir="ltr"
                  >
                    {entry.phone}
                  </div>
                </button>
              ))}
            </div>
          </section>
        </RevealBlock>

        {/* 6. Scientific Psychology Hub (Uniform 8-Tile Index) */}
        <section className="space-y-7">
          <RevealBlock className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B2340] dark:text-white">
              {t.homeSections.featuredTopics}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              {pick({
                ar: "محتوى علمي منظم، مختبر تقنيات حديثة، وتجارب معرفية تفاعلية.",
                en: "Structured psychology knowledge, modern clinical protocols, and cognitive labs.",
                ku: "زانیاریێن زانستی، تەکنیکێن نوو و ئەزموونێن کارلێکەر.",
              })}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {scientificHub.map(({ id, Icon, desc }, idx) => (
              <RevealBlock key={id} delay={idx * 0.04} className="flex">
                <SpotlightSurface
                  onClick={() => onNavigate(id)}
                  className="w-full text-start p-5 rounded-xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 hover:border-[#0E7490] dark:hover:border-teal-500 cursor-pointer group min-w-0"
                >
                  <div className="flex items-start gap-3.5 w-full">
                    <Icon className="w-5 h-5 text-[#0E7490] dark:text-teal-400 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110" />
                    <div className="min-w-0 space-y-1">
                      <div className="font-bold text-sm text-[#0B2340] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-teal-300 transition-colors truncate">
                        {t.sections[id]}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                        {pick(desc)}
                      </div>
                    </div>
                  </div>
                </SpotlightSurface>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* 7. Editorial Reading Band: Articles & Featured Verified Fact */}
        <section className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8 border-t border-slate-200 dark:border-slate-800">
          <RevealBlock className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B2340] dark:text-white">
                {t.homeSections.latestArticles}
              </h2>
              <button
                onClick={() => onNavigate("articles")}
                className="text-xs font-semibold text-[#0E7490] dark:text-teal-400 hover:underline cursor-pointer whitespace-nowrap"
              >
                {t.common.readMore}
              </button>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {ARTICLES_DATA.map((art) => (
                <button
                  key={art.id}
                  onClick={() => onNavigate("articles")}
                  className="w-full text-start py-4 first:pt-2 group cursor-pointer space-y-1.5 transition-colors"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {pick(art.category)} · {art.date} · {art.readTimeMinutes} min
                  </div>
                  <h3 className="font-bold text-base text-[#0B2340] dark:text-white group-hover:text-[#0E7490] dark:group-hover:text-teal-300 transition-colors">
                    {pick(art.title)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {pick(art.excerpt)}
                  </p>
                </button>
              ))}
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="lg:col-span-5 space-y-4">
            <DailyTipBanner
              onOpenSettings={onOpenDailyTip}
              reminderEnabled={dailyTipActive}
            />
            <div className="rounded-2xl bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-slate-800 p-5 space-y-2">
              <div className="text-xs font-semibold text-[#0E7490] dark:text-teal-400">
                {t.homeSections.dailyFacts} · {pick(todayFact.category)}
              </div>
              <h3 className="text-sm font-bold text-[#0B2340] dark:text-white leading-snug">
                {pick(todayFact.title)}
              </h3>
              <button
                onClick={() => onNavigate("content")}
                className="group text-xs font-semibold text-[#0E7490] dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>{t.common.explore}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </button>
            </div>
          </RevealBlock>
        </section>
      </div>
    </div>
  );
}
