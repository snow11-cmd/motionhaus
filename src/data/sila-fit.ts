/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Locale } from "@/lib/i18n";

export interface FitColor {
  name: string;
  hex: string;
}

export interface FitHotspot {
  id: string;
  num: string;
  title: string;
  body: string;
  point: [number, number, number];
}

export interface FitGarment {
  key: "tee" | "trousers";
  kicker: string;
  name: string;
  caption: string;
  price: string;
  description: string;
  colors: FitColor[];
  defaultColor: number;
  hotspots: FitHotspot[];
  measureTitle: string;
  measurements: { label: string; value: string }[];
  chart: {
    title: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
  };
  specs: { label: string; value: string }[];
}

export interface FitCopy {
  barLabel: string;
  barText: string;
  barWork: string;
  barCta: string;
  nav: string[];
  navCta: string;
  header: {
    kicker: string;
    title1: string;
    titleEm: string;
    sub: string;
    back: string;
  };
  viewer: {
    viewsLabel: string;
    viewTee: string;
    viewTrousers: string;
    viewSet: string;
    setKicker: string;
    setName: string;
    setPrice: string;
    setDescription: string;
    setCaption: string;
    shopRange: string;
    pieceLabel: string;
    lineupKicker: string;
    live: string;
    loading: string;
    drag: string;
    zoomHint: string;
    pause: string;
    play: string;
    front: string;
    back: string;
    zoomIn: string;
    zoomOut: string;
    reset: string;
    controlsLabel: string;
    canvasAlt: string;
    fallbackAlt: string;
    fallbackNote: string;
    paletteLabel: string;
    colorLabel: string;
    detailsKicker: string;
    detailsHint: string;
    detailsAria: string;
    measureTitle: string;
    measureNote: string;
  };
  guide: {
    kicker: string;
    title1: string;
    titleEm: string;
    note: string;
    enquire: string;
    back: string;
  };
  contact: {
    kicker: string;
    title1: string;
    titleEm: string;
    body: string;
    note: string;
    back: string;
  };
}

export interface SilaFitData {
  meta: { title: string; description: string };
  copy: FitCopy;
  tee: FitGarment;
  trousers: FitGarment;
}

const en: SilaFitData = {
  meta: {
    title: "Sila — 3D fit room: T-shirt & trousers",
    description:
      "A concept clothing label by Abdo Osmani with an interactive 3D fit room: turn a heavyweight T-shirt and relaxed trousers, switch colourways, inspect seams and read the measurements and size guide.",
  },
  copy: {
    barLabel: "Concept demo",
    barText:
      "Sila is a fictional clothing label. Designed, written and coded by Abdo Osmani.",
    barWork: "← All work",
    barCta: "Get a site like this",
    nav: ["Collection", "Fit room", "Cloth", "Enquire"],
    navCta: "Start an enquiry",
    header: {
      kicker: "The fit room · Interactive 3D · Concept",
      title1: "Turn it over.",
      titleEm: "Check every seam.",
      sub: "Two everyday pieces from the Sila concept collection — a heavyweight tee and a relaxed trouser — built as real-time 3D garments. Spin them, zoom in, mix the colourways and read the measurements before you enquire.",
      back: "← Back to the collection",
    },
    viewer: {
      viewsLabel: "Choose a view",
      viewTee: "T-shirt",
      viewTrousers: "Trousers",
      viewSet: "Full look",
      setKicker: "The set",
      setName: "The everyday set",
      setPrice: "AED 760 · both pieces",
      setDescription:
        "Tee and trouser together — choose each colour separately. Concept set price, AED 760 instead of AED 800.",
      setCaption: "Two pieces, one everyday set.",
      shopRange: "Shop the full range",
      pieceLabel: "The piece",
      lineupKicker: "The line-up",
      live: "Live 3D",
      loading: "Cutting the pattern…",
      drag: "Drag to turn",
      zoomHint: "+ / − to zoom",
      pause: "Pause",
      play: "Play",
      front: "Front",
      back: "Back",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      reset: "Reset view",
      controlsLabel: "Viewer controls",
      canvasAlt:
        "Interactive 3D model of a Sila T-shirt and relaxed trousers. Drag to rotate, use the buttons to zoom and choose colourways.",
      fallbackAlt: "Close-up of neutral fabric folds in soft studio light",
      fallbackNote:
        "3D preview unavailable in this browser — showing a fabric still. Details and measurements below are still available.",
      paletteLabel: "Colourways",
      colorLabel: "Colour",
      detailsKicker: "Details",
      detailsHint: "Tap a marker on the garment or open a note.",
      detailsAria: "Show detail",
      measureTitle: "Measurements & size guide",
      measureNote:
        "Flat measurements in centimetres — concept sizing, allow ±1.5 cm.",
    },
    guide: {
      kicker: "Size guide & fit notes",
      title1: "Garment measurements,",
      titleEm: "in plain numbers.",
      note: "All measurements are in centimetres, taken flat and doubled where marked full. Concept sizing — allow ±1.5 cm tolerance and enquire if you are between sizes.",
      enquire: "Start an enquiry",
      back: "Back to the collection",
    },
    contact: {
      kicker: "Concept demo — Sila fit room",
      title1: "A garment page that",
      titleEm: "lets people look closer.",
      body: "I design and build editorial fashion sites with real-time 3D — cloth studies, turnable garments, colourways and a clear made-to-order enquiry path. Tell me about your label.",
      note: "Concept demo by AbdoLabs — Sila is not a real brand.",
      back: "See all work",
    },
  },
  tee: {
    key: "tee",
    kicker: "01 — T-shirt",
    name: "Sila Heavyweight Tee",
    caption: "Soft, heavyweight cotton — cut for every day.",
    price: "AED 320",
    description:
      "A boxy, 240 gsm organic cotton tee with a ribbed crew neck, dropped shoulders and a clean twin-needle hem. Cut long enough to tuck or leave loose.",
    colors: [
      { name: "Porcelain", hex: "#edeae3" },
      { name: "Cobalt", hex: "#0b20a8" },
      { name: "Ink", hex: "#14161b" },
      { name: "Sage", hex: "#78836f" },
      { name: "Poppy", hex: "#c1332b" },
    ],
    defaultColor: 1,
    hotspots: [
      {
        id: "tee-collar",
        num: "01",
        title: "Ribbed crew collar",
        body: "A 2×2 rib collar with taped shoulder seams inside, so the neckline keeps its shape wash after wash.",
        point: [0.1, 1.16, 0.25],
      },
      {
        id: "tee-sleeve",
        num: "02",
        title: "Set-in sleeves",
        body: "Mid-length sleeves (21 cm on size M) with a neat turned hem; the shoulder sits slightly dropped for an easy, boxy line.",
        point: [1.28, 0.24, 0.18],
      },
      {
        id: "tee-cloth",
        num: "03",
        title: "Mid-weight jersey",
        body: "240 gsm combed organic cotton, garment-washed for a soft, dry hand that holds its shape through the day.",
        point: [-0.3, 0.32, 0.31],
      },
      {
        id: "tee-hem",
        num: "04",
        title: "Twin-needle hem",
        body: "A double-stitched 2.5 cm bottom hem gives the tee a clean fall and stops it curling at the sides.",
        point: [0.34, -1.14, 0.26],
      },
    ],
    measureTitle: "Size M · garment flat, cm",
    measurements: [
      { label: "Chest (full)", value: "108" },
      { label: "Body length", value: "71" },
      { label: "Shoulder", value: "46" },
      { label: "Sleeve", value: "21" },
    ],
    chart: {
      title: "T-shirt — size chart (cm)",
      columns: ["S", "M", "L", "XL"],
      rows: [
        { label: "Chest (full)", values: ["102", "108", "114", "120"] },
        { label: "Body length", values: ["69", "71", "73", "75"] },
        { label: "Shoulder", values: ["44", "46", "48", "50"] },
        { label: "Sleeve", values: ["20", "21", "22", "23"] },
      ],
    },
    specs: [
      { label: "Fabric", value: "240 gsm organic cotton jersey" },
      { label: "Fit", value: "Relaxed, dropped shoulder" },
      { label: "Care", value: "Machine wash 30° · line dry" },
    ],
  },
  trousers: {
    key: "trousers",
    kicker: "02 — Trousers",
    name: "Sila Relaxed Trouser",
    caption: "Relaxed brushed twill — pressed and ready.",
    price: "AED 480",
    description:
      "A mid-rise, relaxed straight-leg trouser in brushed cotton twill, finished with belt loops, a covered button, pressed creases and a turned cuff.",
    colors: [
      { name: "Ecru", hex: "#dcd3c2" },
      { name: "Slate", hex: "#4a5058" },
      { name: "Ink", hex: "#14161b" },
      { name: "Cobalt", hex: "#0b20a8" },
    ],
    defaultColor: 0,
    hotspots: [
      {
        id: "trouser-waist",
        num: "01",
        title: "Waistband & belt loops",
        body: "A 3.5 cm self-fabric waistband with five belt loops and a clean top-stitch, made to sit at the natural waist.",
        point: [0.28, 1.62, 0.42],
      },
      {
        id: "trouser-fly",
        num: "02",
        title: "Covered button & fly",
        body: "A covered button and curved fly seam keep the front tidy; the mid-height rise works tucked or loose.",
        point: [0.04, 1.3, 0.47],
      },
      {
        id: "trouser-pocket",
        num: "03",
        title: "Back welt pockets",
        body: "Two double-welt pockets on the back, bar-tacked at the corners and sized for a phone or a cardholder.",
        point: [0.42, 1.18, -0.43],
      },
      {
        id: "trouser-cuff",
        num: "04",
        title: "Pressed crease & turned cuff",
        body: "A stitched front crease runs to a 13 cm turned cuff, helping the straight leg fall cleanly over shoes.",
        point: [0.47, -1.3, 0.36],
      },
    ],
    measureTitle: "Size M · garment flat, cm",
    measurements: [
      { label: "Waist (full)", value: "78" },
      { label: "Hip (full)", value: "108" },
      { label: "Inseam", value: "76" },
      { label: "Front rise", value: "31" },
      { label: "Hem (flat)", value: "19" },
    ],
    chart: {
      title: "Trousers — size chart (cm)",
      columns: ["S", "M", "L", "XL"],
      rows: [
        { label: "Waist (full)", values: ["72", "78", "84", "92"] },
        { label: "Hip (full)", values: ["102", "108", "114", "122"] },
        { label: "Inseam", values: ["75", "76", "77", "78"] },
        { label: "Front rise", values: ["30", "31", "32", "33"] },
        { label: "Hem (flat)", values: ["18", "19", "20", "21"] },
      ],
    },
    specs: [
      { label: "Fabric", value: "320 gsm brushed cotton twill" },
      { label: "Fit", value: "Mid-rise, relaxed straight" },
      { label: "Care", value: "Machine wash 30° · warm iron" },
    ],
  },
};

const ar: SilaFitData = {
  meta: {
    title: "صلة — غرفة القياس ثلاثية الأبعاد: تيشيرت وبنطلون",
    description:
      "نموذج علامة ملابس من عبدو عثماني مع غرفة قياس ثلاثية الأبعاد تفاعلية: أدر تيشيرت ثقيل الوزن وبنطلونًا مريحًا، بدّل الألوان، افحص الخياطة واقرأ المقاسات ودليل القياس — بالعربية والإنجليزية.",
  },
  copy: {
    barLabel: "نموذج تصميم",
    barText:
      "صلة علامة ملابس افتراضية. صُمّم الموقع وكُتب وطُوّر من قِبل عبدو عثماني.",
    barWork: "← كل الأعمال",
    barCta: "أريد موقعًا مثل هذا",
    nav: ["التشكيلة", "غرفة القياس", "القماش", "استفسار"],
    navCta: "ابدأ استفسارًا",
    header: {
      kicker: "غرفة القياس · ثلاثي الأبعاد تفاعلي · نموذج",
      title1: "أدر القطعة.",
      titleEm: "وافحص كل خياطة.",
      sub: "قطعتان يوميتان من تشكيلة صلة الافتراضية — تيشيرت ثقيل الوزن وبنطلون مريح — مبنيتان كمجسمين ثلاثيي الأبعاد في المتصفح. أدرهما، قرّب الصورة، اختر لون كل قطعة واقرأ المقاسات قبل الاستفسار.",
      back: "← العودة إلى التشكيلة",
    },
    viewer: {
      viewsLabel: "اختر العرض",
      viewTee: "تيشيرت",
      viewTrousers: "بنطلون",
      viewSet: "الإطلالة كاملة",
      setKicker: "الطقم",
      setName: "طقم كل يوم",
      setPrice: "٧٦٠ درهمًا · القطعتان",
      setDescription:
        "التيشيرت والبنطلون معًا — اختر لون كل قطعة على حدة. سعر افتراضي للطقم ٧٦٠ درهمًا بدل ٨٠٠.",
      setCaption: "قطعتان، طقم واحد لكل يوم.",
      shopRange: "تسوّق التشكيلة كاملة",
      pieceLabel: "القطعة",
      lineupKicker: "التشكيلة",
      live: "ثلاثي الأبعاد حيّ",
      loading: "نُقصّ الباترون…",
      drag: "اسحب للتدوير",
      zoomHint: "+ / − للتقريب",
      pause: "إيقاف",
      play: "تشغيل",
      front: "أمام",
      back: "خلف",
      zoomIn: "تقريب",
      zoomOut: "إبعاد",
      reset: "إعادة الضبط",
      controlsLabel: "أدوات العرض",
      canvasAlt:
        "مجسم ثلاثي الأبعاد تفاعلي لتيشيرت وبنطلون من صلة. اسحب للتدوير واستخدم الأزرار للتقريب واختيار الألوان.",
      fallbackAlt: "لقطة قريبة لطيات قماش محايد في ضوء استوديو ناعم",
      fallbackNote:
        "معاينة الأبعاد الثلاثة غير متاحة في هذا المتصفح — نعرض صورة القماش. التفاصيل والمقاسات أدناه متاحة كما هي.",
      paletteLabel: "درجات اللون",
      colorLabel: "اللون",
      detailsKicker: "التفاصيل",
      detailsHint: "اضغط رقمًا على القطعة أو افتح ملاحظة.",
      detailsAria: "اعرض التفصيلة",
      measureTitle: "المقاسات ودليل القياس",
      measureNote:
        "مقاسات مسطّحة بالسنتيمتر — مقاسات افتراضية، اسمح بفارق ±١٫٥ سم.",
    },
    guide: {
      kicker: "دليل المقاسات وملاحظات القصّة",
      title1: "مقاسات القطع،",
      titleEm: "بأرقام واضحة.",
      note: "كل المقاسات بالسنتيمتر، تُؤخذ والقطعة مسطّحة وتُضاعف حيث كُتب «كامل». مقاسات افتراضية — اسمح بفارق ±١٫٥ سم واستفسر إن كنت بين مقاسين.",
      enquire: "ابدأ استفسارًا",
      back: "العودة إلى التشكيلة",
    },
    contact: {
      kicker: "نموذج تصميم — غرفة قياس صلة",
      title1: "صفحة قطعة",
      titleEm: "تدع الناس ينظرون عن قرب.",
      body: "أصمّم وأبني مواقع أزياء تحريرية بتقنيات ثلاثية الأبعاد — دراسات قماش، قطع قابلة للتدوير، درجات ألوان، ومسار استفسار واضح للقطع حسب الطلب. أخبرني عن علامتك.",
      note: "نموذج من AbdoLabs — صلة ليست علامة حقيقية.",
      back: "شاهد كل الأعمال",
    },
  },
  tee: {
    key: "tee",
    kicker: "٠١ — تيشيرت",
    name: "تيشيرت صلة ثقيل الوزن",
    caption: "قطن ثقيل ناعم — مصمّم لكل يوم.",
    price: "٣٢٠ درهمًا",
    description:
      "تيشيرت بقصّة مستقيمة من قطن عضوي بوزن ٢٤٠ غم، بياقة دائرية مضلّعة وأكتاف منسدلة وحاشية نظيفة مزدوجة الخياطة. طويل بما يكفي ليدخل في البنطلون أو يُترك حرًا.",
    colors: [
      { name: "عاجي", hex: "#edeae3" },
      { name: "كوبالت", hex: "#0b20a8" },
      { name: "حبري", hex: "#14161b" },
      { name: "زيتوني", hex: "#78836f" },
      { name: "أحمر", hex: "#c1332b" },
    ],
    defaultColor: 1,
    hotspots: [
      {
        id: "tee-collar",
        num: "٠١",
        title: "ياقة دائرية مضلّعة",
        body: "ياقة مضلّعة ٢×٢ مع شريط تقوية داخلي عند الكتفين، لتحافظ الياقة على شكلها بعد كل غسلة.",
        point: [0.1, 1.16, 0.25],
      },
      {
        id: "tee-sleeve",
        num: "٠٢",
        title: "أكمام مثبّتة بخياطة نظيفة",
        body: "أكمام متوسطة الطول (٢١ سم في مقاس M) بحاشية مطوية أنيقة؛ خط الكتف منسدل قليلًا لمنح القطعة قصّة مريحة.",
        point: [1.28, 0.24, 0.18],
      },
      {
        id: "tee-cloth",
        num: "٠٣",
        title: "قماش جيرسي متوسط الثقل",
        body: "قطن عضوي ممشّط بوزن ٢٤٠ غم، مغسول كقطعة جاهزة لملمس ناعم وجاف يحافظ على شكله طوال اليوم.",
        point: [-0.3, 0.32, 0.31],
      },
      {
        id: "tee-hem",
        num: "٠٤",
        title: "حاشية مزدوجة الخياطة",
        body: "حاشية سفلية بعرض ٢٫٥ سم بخياطة مزدوجة تمنح التيشيرت سقوطًا نظيفًا وتمنع التفتّل عند الجانبين.",
        point: [0.34, -1.14, 0.26],
      },
    ],
    measureTitle: "مقاس M · القطعة مسطّحة، سم",
    measurements: [
      { label: "محيط الصدر (كامل)", value: "١٠٨" },
      { label: "طول الجسم", value: "٧١" },
      { label: "عرض الكتف", value: "٤٦" },
      { label: "طول الكم", value: "٢١" },
    ],
    chart: {
      title: "التيشيرت — دليل المقاسات (سم)",
      columns: ["S", "M", "L", "XL"],
      rows: [
        {
          label: "محيط الصدر (كامل)",
          values: ["١٠٢", "١٠٨", "١١٤", "١٢٠"],
        },
        { label: "طول الجسم", values: ["٦٩", "٧١", "٧٣", "٧٥"] },
        { label: "عرض الكتف", values: ["٤٤", "٤٦", "٤٨", "٥٠"] },
        { label: "طول الكم", values: ["٢٠", "٢١", "٢٢", "٢٣"] },
      ],
    },
    specs: [
      { label: "القماش", value: "جيرسي قطن عضوي ٢٤٠ غم" },
      { label: "القصّة", value: "مريحة، بكتف منسدل" },
      { label: "العناية", value: "غسيل آلي ٣٠° · تجفيف على الحبل" },
    ],
  },
  trousers: {
    key: "trousers",
    kicker: "٠٢ — بنطلون",
    name: "بنطلون صلة المريح",
    caption: "تويل قطني مريح — مكوي وجاهز.",
    price: "٤٨٠ درهمًا",
    description:
      "بنطلون متوسط الخصر بقصّة مستقيمة مريحة من قماش تويل قطني مفرّش — عُرى للحزام، زر مغلّف، ثنية أمامية مكوية وحاشية مطوية.",
    colors: [
      { name: "إيكرو", hex: "#dcd3c2" },
      { name: "رمادي حجري", hex: "#4a5058" },
      { name: "حبري", hex: "#14161b" },
      { name: "كوبالت", hex: "#0b20a8" },
    ],
    defaultColor: 0,
    hotspots: [
      {
        id: "trouser-waist",
        num: "٠١",
        title: "حزام الخصر وعُرى الحزام",
        body: "خصر من قماش القطعة نفسه بعرض ٣٫٥ سم وخمس عُرى للحزام وخياطة علوية نظيفة، صُمّم ليجلس عند الخصر الطبيعي.",
        point: [0.28, 1.62, 0.42],
      },
      {
        id: "trouser-fly",
        num: "٠٢",
        title: "زر مغلّف وسحّاب أمامي",
        body: "زر مغلّف بالقماش وخط سحّاب منحنٍ يحافظان على مظهر أمامي مرتب؛ الارتفاع متوسط لقصّة مريحة داخل البنطلون أو خارجه.",
        point: [0.04, 1.3, 0.47],
      },
      {
        id: "trouser-pocket",
        num: "٠٣",
        title: "جيوب خلفية مبطّنة",
        body: "جيبان خلفيان مبطّنان بخياطة مزدوجة مع تقوية عند الزوايا، بحجم يتسع لهاتف أو محفظة صغيرة.",
        point: [0.42, 1.18, -0.43],
      },
      {
        id: "trouser-cuff",
        num: "٠٤",
        title: "ثنية مكوية وحاشية مطوية",
        body: "ثنية أمامية مخيطة تمتد إلى حاشية مطوية بعرض ١٣ سم، تساعد الساق المستقيمة على السقوط بنظافة فوق الحذاء.",
        point: [0.47, -1.3, 0.36],
      },
    ],
    measureTitle: "مقاس M · القطعة مسطّحة، سم",
    measurements: [
      { label: "محيط الخصر (كامل)", value: "٧٨" },
      { label: "محيط الأرداف (كامل)", value: "١٠٨" },
      { label: "طول الحجر الداخلي", value: "٧٦" },
      { label: "ارتفاع الخصر الأمامي", value: "٣١" },
      { label: "عرض الحاشية (مسطّح)", value: "١٩" },
    ],
    chart: {
      title: "البنطلون — دليل المقاسات (سم)",
      columns: ["S", "M", "L", "XL"],
      rows: [
        {
          label: "محيط الخصر (كامل)",
          values: ["٧٢", "٧٨", "٨٤", "٩٢"],
        },
        {
          label: "محيط الأرداف (كامل)",
          values: ["١٠٢", "١٠٨", "١١٤", "١٢٢"],
        },
        {
          label: "طول الحجر الداخلي",
          values: ["٧٥", "٧٦", "٧٧", "٧٨"],
        },
        {
          label: "ارتفاع الخصر الأمامي",
          values: ["٣٠", "٣١", "٣٢", "٣٣"],
        },
        {
          label: "عرض الحاشية (مسطّح)",
          values: ["١٨", "١٩", "٢٠", "٢١"],
        },
      ],
    },
    specs: [
      { label: "القماش", value: "تويل قطني مفرّش ٣٢٠ غم" },
      { label: "القصّة", value: "خصر متوسط، ساق مستقيمة مريحة" },
      { label: "العناية", value: "غسيل آلي ٣٠° · كي دافئ" },
    ],
  },
};

export const silaFit: Record<Locale, SilaFitData> = { en, ar };
