import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type Language = "ar" | "en" | "ku";
export type Theme = "light" | "dark";

export type LocalizedText = {
  ar: string;
  en: string;
  ku: string;
};

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  dir: "rtl" | "ltr";
  isRTL: boolean;
  theme: Theme;
  toggleTheme: () => void;
  pick: (text: LocalizedText) => string;
  t: typeof UI_TEXT.ar;
}

export const UI_TEXT = {
  ar: {
    brandSlogan: "PSYCHNOTE في كل مكان",
    nav: {
      home: "الرئيسية",
      sections: "أقسام علم النفس",
      psychmap: "PSYCHMAP",
      articles: "المقالات",
      about: "حول المنصة",
      search: "بحث",
      menu: "القائمة",
    },
    hero: {
      eyebrow: "منصة علمية وتوعوية متعددة اللغات · دهوك، إقليم كوردستان",
      title: "افهم العقل، واكتشف السلوك الإنساني، وتعمّق في علم النفس.",
      subtitle:
        "مرجع علمي مبسّط يجمع بين أساسيات علم النفس والأعصاب، والتجارب التفاعلية، وأدوات الوعي الذاتي غير التشخيصية، ودليل PSYCHMAP للوصول إلى خدمات الصحة النفسية.",
      primaryCta: "استكشف علم النفس",
      secondaryCta: "اكتشف PSYCHMAP",
      disclaimer:
        "ملاحظة: المحتوى وأدوات التقييم الذاتي تعليمية وتوعوية ولا تُعد تشخيصاً طبياً أو بديلاً عن استشارة المختص.",
    },
    common: {
      back: "رجوع",
      backHome: "العودة للرئيسية",
      explore: "استكشاف",
      readMore: "اقرأ المزيد",
      close: "إغلاق",
      searchPlaceholder: "ابحث عن مصطلح، اضطراب، نظرية، مقال، أو خدمة نفسية...",
      noResults: "لم يتم العثور على نتائج مطابقة.",
      clearFilters: "إعادة ضبط البحث",
      references: "المراجع العلمية",
      disclaimer: "إخلاء مسؤولية",
      all: "الكل",
      copy: "نسخ",
      copied: "تم النسخ",
      call: "اتصال",
      email: "بريد إلكتروني",
      pendingVerification: "قيد التحقق",
      save: "حفظ",
      reset: "إعادة ضبط",
      start: "بدء",
      pause: "إيقاف مؤقت",
      resume: "متابعة",
      complete: "إكمال",
      completed: "مكتمل",
      today: "اليوم",
      loading: "جاري التحميل...",
    },
    sections: {
      home: "الرئيسية",
      mood: "مزاجي",
      emergency: "الإسعاف النفسي",
      assessment: "التقييم الذاتي",
      student: "ركن الطالب",
      content: "المحتوى اليومي",
      theories: "النظريات النفسية",
      safety: "الأمان النفسي",
      disorders: "الاضطرابات النفسية",
      brain: "الدماغ والأعصاب",
      experiments: "مختبر التجارب",
      patterns: "اكتشف أنماطك",
      science: "ماذا يقول العلم؟",
      everyday: "الحياة اليومية",
      history: "تاريخ علم النفس",
      tools: "أدوات وتقنيات حديثة",
      prevention: "الوقاية من المنزل",
      dictionary: "قاموس المصطلحات",
      psychmap: "PSYCHMAP",
      articles: "المقالات",
      about: "حول المنصة",
    },
    homeSections: {
      introKicker: "عن المنصة",
      introTitle: "معرفة نفسية رصينة بلغة قريبة منك",
      introBody:
        "بُنيت PSYCHNOTE لتوفير محتوى نفسي موثوق باللغات العربية والإنجليزية والكوردية (باديني)، مع التركيز على التعليم التفاعلي، والوقاية النفسية، وربط المجتمع بخدمات الدعم المتاحة في دهوك وإقليم كوردستان.",
      featuredTopics: "أبرز أقسام علم النفس",
      disordersTitle: "تصنيف الاضطرابات النفسية",
      disordersDesc: "١٠ تصنيفات معتمدة تضم ٣٥ موضوعاً علمياً موثقاً ومنظماً.",
      latestArticles: "أحدث المقالات العلمية",
      dailyFacts: "حقائق واكتشافات علمية",
      experimentsTitle: "مختبر التجارب التفاعلية",
      experimentsDesc: "جرّب اختبارات الانتباه والذاكرة وزمن الاستجابة وتأثير ستروب مباشرة.",
      studentTitle: "ركن الطالب",
      studentDesc: "استراتيجيات للتعامل مع قلق الامتحانات والمماطلة مع مؤقت بومودورو.",
      dictionaryTitle: "موسوعة المصطلحات النفسية",
      dictionaryDesc: "قاموس بحثي بثلاث لغات يشمل العربية والإنجليزية والكوردية البادينية.",
      psychmapTitle: "دليل PSYCHMAP لخدمات الصحة النفسية",
      psychmapDesc: "١٤ جهة ومختصاً في دهوك وزاخو موثقين من الدليل المطبوع المعتمد.",
      statsTitle: "نظرة على محتوى المنصة",
      missionTitle: "رسالتنا ورؤيتنا",
      missionBody:
        "نؤمن بأن الوعي النفسي حق للجميع، وأن اللغة الدقيقة والوصول الواضح للمعلومة والخدمة يقللان من الوصمة ويعززان الصحة النفسية في المجتمع والجامعة.",
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      ip: "المحتوى محمي بحقوق الملكية الفكرية لأغراض تعليمية وتوعوية.",
      developedBy: "تم التطوير بواسطة KOSRAT A. JOQI — جامعة جيهان دهوك",
      emergencyNote: "في حالات الطوارئ النفسية القصوى في إقليم كوردستان: خط منع الانتحار 80025050",
    },
  },
  en: {
    brandSlogan: "PSYCHNOTE IN EVERY PLACE.",
    nav: {
      home: "Home",
      sections: "Psychology",
      psychmap: "PSYCHMAP",
      articles: "Articles",
      about: "About",
      search: "Search",
      menu: "Menu",
    },
    hero: {
      eyebrow: "Multilingual Scientific Psychology Platform · Duhok, Kurdistan Region",
      title: "Understand the Mind. Explore Human Behavior. Discover Psychology.",
      subtitle:
        "An accessible scientific hub uniting psychology and neuroscience fundamentals, interactive experiments, non-diagnostic self-awareness tools, and the PSYCHMAP directory of mental health services.",
      primaryCta: "Explore Psychology",
      secondaryCta: "Discover PSYCHMAP",
      disclaimer:
        "Note: Content and self-assessment tools are educational only and do not constitute clinical diagnosis or professional care.",
    },
    common: {
      back: "Back",
      backHome: "Back to Home",
      explore: "Explore",
      readMore: "Read More",
      close: "Close",
      searchPlaceholder: "Search terms, disorders, theories, articles, or services...",
      noResults: "No matching results found.",
      clearFilters: "Reset Search",
      references: "Scientific References",
      disclaimer: "Disclaimer",
      all: "All",
      copy: "Copy",
      copied: "Copied",
      call: "Call",
      email: "Email",
      pendingVerification: "Pending verification",
      save: "Save",
      reset: "Reset",
      start: "Start",
      pause: "Pause",
      resume: "Resume",
      complete: "Complete",
      completed: "Completed",
      today: "Today",
      loading: "Loading...",
    },
    sections: {
      home: "Home",
      mood: "My Mood",
      emergency: "Psychological First Aid",
      assessment: "Self-Assessment",
      student: "Student Corner",
      content: "Daily Psychology",
      theories: "Psychological Theories",
      safety: "Psychological Safety",
      disorders: "Psychological Disorders",
      brain: "Human Brain",
      experiments: "Experiment Lab",
      patterns: "Discover Patterns",
      science: "What Science Says",
      everyday: "Everyday Life",
      history: "History Timeline",
      tools: "Modern Techniques",
      prevention: "Home Prevention",
      dictionary: "Dictionary",
      psychmap: "PSYCHMAP",
      articles: "Articles",
      about: "About",
    },
    homeSections: {
      introKicker: "About PSYCHNOTE",
      introTitle: "Evidence-based psychology made clear and accessible",
      introBody:
        "PSYCHNOTE delivers structured, scientifically grounded psychology education in Arabic, English, and Kurdish (Badini), combining interactive learning, mental health literacy, and verified local service discovery in Duhok and the Kurdistan Region.",
      featuredTopics: "Featured Psychology Sections",
      disordersTitle: "Psychological Disorders Index",
      disordersDesc: "10 DSM-5-TR / ICD-11 categories covering 35 evidence-based topics.",
      latestArticles: "Latest Scientific Articles",
      dailyFacts: "Scientific Facts & Discoveries",
      experimentsTitle: "Interactive Experiment Laboratory",
      experimentsDesc: "Run live attention, working memory, Stroop, and reaction-time tasks.",
      studentTitle: "Student Corner",
      studentDesc: "Practical strategies for exam anxiety, procrastination, and a built-in Pomodoro timer.",
      dictionaryTitle: "Psychology Dictionary",
      dictionaryDesc: "Searchable trilingual glossary spanning Arabic, English, and Kurdish Badini.",
      psychmapTitle: "PSYCHMAP Directory",
      psychmapDesc: "14 specialists and institutions in Duhok & Zakho transcribed from the source directory.",
      statsTitle: "Platform at a Glance",
      missionTitle: "Our Mission",
      missionBody:
        "We believe psychological literacy should be universally reachable, reducing stigma through accurate language, open education, and transparent access to qualified support.",
    },
    footer: {
      rights: "All rights reserved.",
      ip: "All content is protected for educational and awareness purposes.",
      developedBy: "Developed by KOSRAT A. JOQI — Cihan University Duhok",
      emergencyNote: "Kurdistan Region emergency suicide prevention hotline: 80025050",
    },
  },
  ku: {
    brandSlogan: "PSYCHNOTE ل هەمی جهان",
    nav: {
      home: "سەرەکی",
      sections: "بەشێن دەروونناسیێ",
      psychmap: "PSYCHMAP",
      articles: "گۆتار",
      about: "دەربارە",
      search: "لێگەڕیان",
      menu: "لیستە",
    },
    hero: {
      eyebrow: "پلاتفۆرما زانستی و هۆشیاریێ یا سێ زمان · دهۆک، هەرێما کوردستانێ",
      title: "ل مێشکی تێبگەهە، ڕەفتارا مرۆڤی بزانە، و د ناڤ دەروونناسیێ دا کویر ببە.",
      subtitle:
        "سەرچاوەیەکێ زانستی یێ سادە کو زانستێ دەروونی و مێشکی، تاقیکرنێن کارلێکەر، ئامیرێن خۆناسینێ یێن نە-دەستنیشانکەر، و ڕێبەرا PSYCHMAP بۆ گەهشتن ب خزمەتێن ساخلەمیا دەروونی دئینیتە ئێک جهـ.",
      primaryCta: "دەروونناسیێ بزانە",
      secondaryCta: "PSYCHMAP بدۆزە",
      disclaimer:
        "تێبینی: ناڤەرۆک و ئامیرێن هەلسەنگاندنا خۆیی ب تنێ بۆ فێربوون و هۆشیاریێ نە و نابنە دەستنیشانکرنا پزیشکی یان جهگرێ پسپۆران.",
    },
    common: {
      back: "زڤڕین",
      backHome: "زڤڕین بۆ سەرەکی",
      explore: "ڤەکۆلین",
      readMore: "پتر بخوینە",
      close: "گرتن",
      searchPlaceholder: "ل پەیڤ، نەخۆشی، تیۆری، گۆتار، یان خزمەتا دەروونی بگەڕە...",
      noResults: "چ ئەنجامێن گونجای نەهاتنە دیتن.",
      clearFilters: "لێگەڕیانێ پاقژ بکە",
      references: "سەرچاوێن زانستی",
      disclaimer: "تێبینیا یاسایی",
      all: "هەمی",
      copy: "کۆپیکرن",
      copied: "هاتە کۆپیکرن",
      call: "پەیوەندی",
      email: "ئیمێل",
      pendingVerification: "ل هیڤیا پشتراستکرنێ",
      save: "پاشکەفتن",
      reset: "دووبارەکرن",
      start: "دەستپێکرن",
      pause: "ڕاوەستاندنا دەمکی",
      resume: "بەردەوامبوون",
      complete: "تەمامکرن",
      completed: "تەمامبوو",
      today: "ئەڤرۆ",
      loading: "چاڤەرێ بە...",
    },
    sections: {
      home: "سەرەکی",
      mood: "مەزاجێ من",
      emergency: "فریاگوزاریا دەروونی",
      assessment: "هەلسەنگاندنا خۆیی",
      student: "گۆشا قوتابی",
      content: "ناڤەرۆکا ڕۆژانە",
      theories: "تیۆریێن دەروونی",
      safety: "تەناهیا دەروونی",
      disorders: "تێکچوونێن دەروونی",
      brain: "مێشک و دەمار",
      experiments: "تاقیگەها ئەزموونان",
      patterns: "شێوازێن خۆ بدۆزە",
      science: "زانست چ دبێژیت؟",
      everyday: "ژیانا ڕۆژانە",
      history: "مێژووا دەروونناسیێ",
      tools: "تەکنیکێن نوو",
      prevention: "خۆپاراستن ل مالێ",
      dictionary: "فەرهەنگا پەیڤان",
      psychmap: "PSYCHMAP",
      articles: "گۆتار",
      about: "دەربارە",
    },
    homeSections: {
      introKicker: "دەربارەی پلاتفۆرمێ",
      introTitle: "زانیاریا دەروونی یا باوەرپێکری ب زمانێ تە",
      introBody:
        "PSYCHNOTE هاتیە دروستکرن بۆ پێشکێشکرنا زانیاریێن زانستی و باوەرپێکری ب زمانێن عەرەبی، ئینگلیزی، و کوردی (بادینی)، دگەل فێربوونا کارلێکەر و ڕێبەرکرنا خەلکی بۆ خزمەتێن دەروونی ل دهۆکێ و هەرێما کوردستانێ.",
      featuredTopics: "بەشێن سەرەکی یێن دەروونناسیێ",
      disordersTitle: "پۆلینکرنا تێکچوونێن دەروونی",
      disordersDesc: "١٠ بەشێن فەرمی و ٣٥ بابەتێن زانستی ب شێوەیەکێ ڕێکوپێک.",
      latestArticles: "گۆتارێن نوو یێن زانستی",
      dailyFacts: "ڕاستی و ڤەدیتنێن زانستی",
      experimentsTitle: "تاقیگەها ئەزموونێن کارلێکەر",
      experimentsDesc: "ئەزموونێن سەرنج، بیر، دەمێ بەرسڤدانێ، و کارتێکرنا سترۆپ بجەربینە.",
      studentTitle: "گۆشا قوتابی",
      studentDesc: "ڕێک بۆ سەرکەفتن ل سەر دوودلیا تاقیکرنان و دواخستنێ دگەل دەمژمێرا پۆمۆدۆرۆ.",
      dictionaryTitle: "فەرهەنگا پەیڤێن دەروونناسیێ",
      dictionaryDesc: "فەرهەنگەکا سێ زمان بۆ لێگەڕیانێ د ناڤ عەرەبی، ئینگلیزی، و کوردی بادینی دا.",
      psychmapTitle: "ڕێبەرا PSYCHMAP بۆ خزمەتێن دەروونی",
      psychmapDesc: "١٤ جهـ و نۆژدار ل دهۆکێ و زاخۆ ژ لیستا چاپکری یا باوەرپێکری.",
      statsTitle: "پوختەیەک ل سەر ناڤەرۆکا پلاتفۆرمێ",
      missionTitle: "ئارمانجا مە",
      missionBody:
        "ئەم باوەر دکەین کو هۆشیاریا دەروونی مافێ هەمی کەسانە، و زمانێ ڕوون و گەهشتن ب زانیاریا ڕاست شەرم و دوودلیێ د ناڤ جڤاکی دا کێم دکەت.",
    },
    footer: {
      rights: "هەمی ماف پاراستی نە.",
      ip: "ناڤەرۆک بۆ مەرەمێن فێربوون و هۆشیاریێ یا پاراستی یە.",
      developedBy: "هاتیە گەشەپێدان ژ لایێ KOSRAT A. JOQI — زانکۆیا جیهان دهۆک",
      emergencyNote: "ل دەمێ تەنگاڤیا دەروونی یا دژوار: هێلا گەرم یا ڕێگرتن ل خۆکوشتنێ 80025050",
    },
  },
} as const;

const LANG_KEY = "psychnote_lang";
const THEME_KEY = "psychnote_theme";

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "ar" || saved === "en" || saved === "ku") return saved;
    } catch {
      // ignore storage errors
    }
    return "ku";
  });

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // ignore storage errors
    }
    return "light";
  });

  const dir: "rtl" | "ltr" = language === "en" ? "ltr" : "rtl";
  const isRTL = dir === "rtl";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language === "ku" ? "ku-Arab" : language;
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch {
      // ignore
    }
  }, [language, dir]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const pick = (text: LocalizedText) => text[language] || text.ku || text.ar;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        dir,
        isRTL,
        theme,
        toggleTheme,
        pick,
        t: UI_TEXT[language] as typeof UI_TEXT.ar,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
