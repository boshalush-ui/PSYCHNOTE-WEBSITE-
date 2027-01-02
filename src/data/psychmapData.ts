import { LocalizedText } from "../contexts/LanguageContext";

export type PsychMapEntryType = "institution" | "professional";

export interface PsychMapEntry {
  id: string;
  order: number;
  type: PsychMapEntryType;
  isFreeService: boolean;
  isEmergencyHotline?: boolean;
  originalName: string;
  printedEnglishLabel?: string;
  name: LocalizedText;
  cityKey: "duhok" | "zakho" | "regional";
  city: LocalizedText;
  address: LocalizedText;
  phone: string;
  email?: string;
  description: LocalizedText;
  verificationNotes: LocalizedText;
}

export const PSYCHMAP_SOURCE_IMAGE =
  "/assets/aistudio/IMG_20270101_185358_326_e642271a.jpg";

export const PSYCHMAP_CREDITS = {
  supervisor: {
    original: "م. ئاراز عادل",
    ar: "م. ئاراز عادل",
    en: "Mr. Araz Adel",
    ku: "م. ئاراز عادل",
  },
  preparers: [
    { original: "نیهار رەشید", ar: "نيهار رشيد", en: "Nihar Rashid", ku: "نیهار رەشید" },
    { original: "مەسرور خالد", ar: "مسرور خالد", en: "Masrur Khalid", ku: "مەسرور خالد" },
    { original: "سیهاد امیر", ar: "سيهاد أمير", en: "Sihad Amir", ku: "سیهاد امیر" },
    { original: "دلدار زبێر", ar: "دلدار زبير", en: "Dildar Zubair", ku: "دلدار زبێر" },
  ],
};

// All 14 exact entries transcribed faithfully from the supplied printed directory photograph.
export const PSYCHMAP_ENTRIES: PsychMapEntry[] = [
  // ============================================================
  // A. Free Psychological Services — Institutions & Centers (7)
  // ============================================================
  {
    id: "inst-1",
    order: 1,
    type: "institution",
    isFreeService: true,
    originalName: "نەخوشخانا ئازادی یا فێرکرنێ",
    printedEnglishLabel: "Azadi Hospital",
    name: {
      ar: "مستشفى آزادي التعليمي — قسم الأمراض النفسية",
      en: "Azadi Teaching Hospital — Psychiatry Department",
      ku: "نەخۆشخانا ئازادی یا فێرکرنێ — پشکا نەخۆشیێت دەروونی",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "قسم الأمراض النفسية (پشکا نەخوشیێت دەروونی)، دهوك",
      en: "Psychiatry Department, Duhok",
      ku: "پشکا نەخۆشیێت دەروونی، دهۆک",
    },
    phone: "07504780752",
    email: "azaditeachinghospital1986@gmail.com",
    description: {
      ar: "جهة تقدم خدمات نفسية مجانية مدرجة ضمن الدليل المطبوع المعتمد لمحافظة دهوك.",
      en: "Public/free psychological service listed in the Duhok printed mental health directory.",
      ku: "جهەکێ بێ بەرامبەر بۆ خزمەتێن دەروونی یێ د ناڤ لیستا چاپکری یا دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "أوقات الدوام والموقع التفصيلي: قيد التحقق.",
      en: "Working hours and detailed street address: Pending verification.",
      ku: "دەمێن دەوامێ و ناڤنیشانێ هویر: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-2",
    order: 2,
    type: "institution",
    isFreeService: true,
    originalName: "سەنتەرێ ساخلەمیا دەروونی یێ زاروک و سنێلان",
    printedEnglishLabel: "Mental health center",
    name: {
      ar: "مركز الصحة النفسية للأطفال والمراهقين",
      en: "Child and Adolescent Mental Health Center",
      ku: "سەنتەرێ ساخلەمیا دەروونی یێ زارۆک و سنێلان",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "حي شرطا سەرى — فوق جامع سعيد بيران وحديقة تيروژك",
      en: "Shurta Sari District — near Saeed Piran Mosque and Tirozhk Park",
      ku: "گەڕەکا شورتا سەری — ل سەر مزگەفتا سعید پیران و باخچێ تیروژک دا",
    },
    phone: "07515348417",
    description: {
      ar: "مركز مجاني للصحة النفسية للأطفال والمراهقين وفق الدليل المطبوع.",
      en: "Free mental health center serving children and adolescents per the source directory.",
      ku: "سەنتەرێ بێ بەرامبەر بۆ ساخلەمیا دەروونی یا زارۆک و سنێلان.",
    },
    verificationNotes: {
      ar: "البريد الإلكتروني وأوقات الدوام: قيد التحقق.",
      en: "Email address and working hours: Pending verification.",
      ku: "ئیمێل و دەمێن دەوامێ: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-3",
    order: 3,
    type: "institution",
    isFreeService: true,
    originalName: "سەنتەرێ رزگاربویان",
    printedEnglishLabel: "Survivor center",
    name: {
      ar: "مركز الناجيات والناجين (سەنتەرێ رزگاربویان)",
      en: "Survivor Center",
      ku: "سەنتەرێ رزگاربویان",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مقابل رئاسة جامعة دهوك",
      en: "Opposite University of Duhok Presidency",
      ku: "بەرامبەر سەرۆکاتیا زانکۆیا دهۆک",
    },
    phone: "07510348231",
    description: {
      ar: "مركز دعم وخدمات نفسية مجانية مدرج في دليل دهوك المطبوع.",
      en: "Free support and psychological services center listed in the Duhok printed directory.",
      ku: "سەنتەرێ هاریکاری و خزمەتێن دەروونی یێ بێ بەرامبەر.",
    },
    verificationNotes: {
      ar: "البريد الإلكتروني وأوقات العمل وتفاصيل البرامج: قيد التحقق.",
      en: "Email, hours, and specific program scope: Pending verification.",
      ku: "ئیمێل، دەمێن کاری، و هویرکاریێن خزمەتێ: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-4",
    order: 4,
    type: "institution",
    isFreeService: true,
    originalName: "کلینیکا ئای پی پی یا ئەلمانی بو چارەسەریا دەروونی",
    printedEnglishLabel: "IPP German clinic",
    name: {
      ar: "العيادة الألمانية (IPP) للعلاج النفسي",
      en: "IPP German Clinic for Psychotherapy",
      ku: "کلینیکا ئای پی پی یا ئەلمانی بۆ چارەسەریا دەروونی",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "شارع مجمع مازی — مبنى كلية العلوم الصحية",
      en: "Mazi Complex Road — College of Health Sciences Building",
      ku: "جادا کۆمەلگەها مازی، ئاڤاهیێ کۆلیژا زانستێن تەندروستی",
    },
    phone: "07515496617",
    description: {
      ar: "عيادة مجانية للعلاج النفسي مدرجة ضمن قائمة الجهات المجانية في الدليل المطبوع.",
      en: "Listed under free psychological service centers in the printed Duhok directory.",
      ku: "کلینیکا بێ بەرامبەر بۆ چارەسەریا دەروونی ل دهۆکێ.",
    },
    verificationNotes: {
      ar: "البريد الإلكتروني وأوقات المراجعة: قيد التحقق.",
      en: "Email and appointment hours: Pending verification.",
      ku: "ئیمێل و دەمێن سەرەدانێ: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-5",
    order: 5,
    type: "institution",
    isFreeService: true,
    originalName: "کلینیکا چارەسەریا دەروونی یا ئالودەبوونێ",
    name: {
      ar: "عيادة العلاج النفسي للإدمان",
      en: "Psychological Treatment Clinic for Addiction",
      ku: "کلینیکا چارەسەریا دەروونی یا ئالودەبوونێ",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "في معهد العلاج النفسي والصدمات في جامعة دهوك",
      en: "At the Institute for Psychotherapy and Psychotraumatology, University of Duhok",
      ku: "ل پەیمانگەها چارەسەریا دەروونی و ترومایێ ل زانکۆیا دهۆک",
    },
    phone: "07512002536",
    description: {
      ar: "عيادة علاج نفسي متعلقة بالإدمان مدرجة ضمن الجهات المجانية في دليل دهوك.",
      en: "Addiction-focused psychological treatment clinic listed under free services in the directory.",
      ku: "کلینیکا چارەسەریا دەروونی یا ئالودەبوونێ د ناڤ جهێن بێ بەرامبەر دا.",
    },
    verificationNotes: {
      ar: "الاسم الإنجليزي الرسمي والبريد الإلكتروني وأوقات الدوام: قيد التحقق.",
      en: "Official English label, email, and hours: Pending verification.",
      ku: "ناڤێ فەرمی یێ ئینگلیزی، ئیمێل، و دەمێن دەوامێ: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-6",
    order: 6,
    type: "institution",
    isFreeService: true,
    originalName: "دەزگەهێ ژیان بو مافێ مروڤی",
    printedEnglishLabel: "Jiyan foundation",
    name: {
      ar: "مؤسسة ژيان لحقوق الإنسان",
      en: "Jiyan Foundation for Human Rights",
      ku: "دەزگەهێ ژیان بۆ مافێ مرۆڤی",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مالتا السفلية (مالتا بنى) — مبنى الجوازات القديم",
      en: "Lower Malta (Malta Bini) — Old Passport Building",
      ku: "مالتا بنی — ئاڤاهیێ جوازاتێن کەڤن",
    },
    phone: "07507375111",
    description: {
      ar: "مؤسسة مدرجة ضمن مراكز الخدمات النفسية المجانية في دليل دهوك المطبوع.",
      en: "Listed under free psychological services in the printed Duhok directory.",
      ku: "دەزگەهەکێ د ناڤ لیستا جهێن بێ بەرامبەر بۆ خزمەتێن دەروونی دا.",
    },
    verificationNotes: {
      ar: "البريد الإلكتروني وساعات العمل: قيد التحقق.",
      en: "Email and operating hours: Pending verification.",
      ku: "ئیمێل و دەمێن کاری: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "inst-7",
    order: 7,
    type: "institution",
    isFreeService: true,
    isEmergencyHotline: true,
    originalName: "هێلا گەرم یا رێگرتن ل خو کوشتن",
    printedEnglishLabel: "Emergency suicide prevention hotline",
    name: {
      ar: "الخط الساخن لمنع الانتحار",
      en: "Emergency Suicide Prevention Hotline",
      ku: "هێلا گەرم یا ڕێگرتن ل خۆکوشتن",
    },
    cityKey: "regional",
    city: {
      ar: "غير محدد (قيد التحقق)",
      en: "Not specified (pending verification)",
      ku: "نەهاتیە دیارکرن (ل هیڤیا پشتراستکرنێ)",
    },
    address: {
      ar: "خدمة اتصال هاتفي للطوارئ",
      en: "Telephone emergency support line",
      ku: "خزمەتا پەیوەندیا تەلەفونی یا تەنگاڤیێ",
    },
    phone: "80025050",
    description: {
      ar: "خط طوارئ مجاني مخصص لمنع الانتحار والدعم الفوري كما ورد في الدليل المطبوع.",
      en: "Emergency suicide prevention hotline exactly as recorded in the printed directory.",
      ku: "هێلا گەرم یا تەنگاڤیێ بۆ ڕێگرتن ل خۆکوشتن و هاریکاریا بلەز.",
    },
    verificationNotes: {
      ar: "نطاق التغطية الجغرافي وساعات العمل الرسمية: قيد التحقق.",
      en: "Exact geographic coverage and official operating hours: Pending verification.",
      ku: "جهێ ڤەگرتنێ و دەمێن فەرمی یێن کاری: ل هیڤیا پشتراستکرنێ.",
    },
  },

  // ============================================================
  // B. Private Psychological Doctors / Professionals (7)
  // ============================================================
  {
    id: "prof-1",
    order: 1,
    type: "professional",
    isFreeService: false,
    originalName: "د. پرجان هاشم ئاکرەیی",
    name: {
      ar: "د. برجان هاشم ئاكره‌يي",
      en: "Dr. Pirjan Hashim Akreyi",
      ku: "د. پرجان هاشم ئاکرەیی",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مستشفى ميدي (نەخوشخانا میدی)، دهوك",
      en: "Medi Hospital, Duhok",
      ku: "نەخۆشخانا میدی، دهۆک",
    },
    phone: "07504504864",
    description: {
      ar: "طبيب مختص ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارێ تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-2",
    order: 2,
    type: "professional",
    isFreeService: false,
    originalName: "د. یوسف علی یاسین",
    name: {
      ar: "د. يوسف علي ياسين",
      en: "Dr. Yousif Ali Yasin",
      ku: "د. یوسف علی یاسین",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "دهوك — مستشفى شريان (نەخوشخانا شریان)",
      en: "Duhok — Sharyan Hospital",
      ku: "دهۆک — نەخۆشخانا شریان",
    },
    phone: "07507975541",
    description: {
      ar: "طبيب مختص ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارێ تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-3",
    order: 3,
    type: "professional",
    isFreeService: false,
    originalName: "د. ئاڤا غازی رەشید",
    name: {
      ar: "د. آفا غازي رشيد",
      en: "Dr. Ava Ghazi Rashid",
      ku: "د. ئاڤا غازی رەشید",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مستشفى وان غلوبال — شارع گلي (جادا گەلی)",
      en: "One Global Hospital — Gali Street, Duhok",
      ku: "نەخۆشخانا وان گلوبال — جادا گەلی",
    },
    phone: "07507750098",
    description: {
      ar: "طبيبة مختصة ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارا تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-4",
    order: 4,
    type: "professional",
    isFreeService: false,
    originalName: "د. وارژین یاسین سلیمان",
    name: {
      ar: "د. وارژين ياسين سليمان",
      en: "Dr. Warjin Yasin Sulaiman",
      ku: "د. وارژین یاسین سلیمان",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مستشفى دهوك الخاص — بجانب مستشفى أوميد للسرطان",
      en: "Duhok Private Hospital — next to Omed Oncology Hospital",
      ku: "نەخۆشخانا دهۆک یا تایبەت — تەنشت نەخۆشخانا ئومێد یا پەنجەشێرێ",
    },
    phone: "07507547343",
    description: {
      ar: "طبيبة مختصة ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارا تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-5",
    order: 5,
    type: "professional",
    isFreeService: false,
    originalName: "د. عدنان أسعد طاهر",
    name: {
      ar: "د. عدنان أسعد طاهر",
      en: "Dr. Adnan Asaad Taher",
      ku: "د. عدنان أسعد طاهر",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "ماسيكي — بالقرب من جامع سيدو",
      en: "Masike — near Seydo Mosque, Duhok",
      ku: "ماسیکێ — نێزیک مزگەفتا سەیدو",
    },
    phone: "07508343130",
    description: {
      ar: "طبيب مختص ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارێ تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-6",
    order: 6,
    type: "professional",
    isFreeService: false,
    originalName: "د. نوزاد سامی",
    name: {
      ar: "د. نوزاد سامي",
      en: "Dr. Nuzad Sami",
      ku: "د. نوزاد سامی",
    },
    cityKey: "zakho",
    city: { ar: "زاخو", en: "Zakho", ku: "زاخۆ" },
    address: {
      ar: "عباسيكي — عيادة ژين (کلینیکا ژین)، زاخو",
      en: "Abasike — Zhin Clinic, Zakho",
      ku: "عەباسیکێ — کلینیکا ژین، زاخۆ",
    },
    phone: "07506315000",
    description: {
      ar: "طبيب مختص في مدينة زاخو ضمن قائمة الأطباء الخاصين للخدمات النفسية في الدليل المطبوع.",
      en: "Specialist in Zakho listed under private doctors for psychological services in the directory.",
      ku: "نۆژدارێ تایبەت ل باژێرێ زاخۆ د ناڤ لیستا خزمەتێن دەروونی دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
  {
    id: "prof-7",
    order: 7,
    type: "professional",
    isFreeService: false,
    originalName: "د. ذکری أحمد",
    name: {
      ar: "د. ذكرى أحمد",
      en: "Dr. Zikri Ahmed",
      ku: "د. ذکری أحمد",
    },
    cityKey: "duhok",
    city: { ar: "دهوك", en: "Duhok", ku: "دهۆک" },
    address: {
      ar: "مستشفى ومجمع ڤين الطبي (نەخوشخانە و کومەلگەها ڤین یا پزیشکی)",
      en: "Vin Medical Hospital and Complex, Duhok",
      ku: "نەخۆشخانە و کۆمەلگەها ڤین یا پزیشکی",
    },
    phone: "07511524550",
    description: {
      ar: "طبيب/ة مختص/ة ضمن قائمة الأطباء الخاصين للخدمات النفسية في دليل دهوك المطبوع.",
      en: "Specialist listed under private doctors for psychological services in the printed directory.",
      ku: "نۆژدارێ تایبەت د ناڤ لیستا خزمەتێن دەروونی یێن دهۆکێ دا.",
    },
    verificationNotes: {
      ar: "التخصص الدقيق، أوقات العيادة، والبريد الإلكتروني: قيد التحقق.",
      en: "Exact subspecialty, clinic hours, and email: Pending verification.",
      ku: "پسپۆریا هویر، دەمێن کلینیکێ، و ئیمێل: ل هیڤیا پشتراستکرنێ.",
    },
  },
];
