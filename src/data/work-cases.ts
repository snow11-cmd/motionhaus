/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

import type { Locale } from "@/lib/i18n";

export interface WorkCaseCopy {
  headline: string;
  intro: string;
  brief: {
    title: string;
    body: string[];
  };
  approach: {
    title: string;
    points: { title: string; body: string }[];
  };
  inside: {
    kicker: string;
    title: string;
    items: { title: string; body: string }[];
  };
}

export const workCases: Record<string, Record<Locale, WorkCaseCopy>> = {
  "nahla-coffee": {
    en: {
      headline: "A neighbourhood café, translated for the phone in your hand.",
      intro:
        "Most café websites are a PDF menu and an Instagram link. Nahla is the opposite: a warm, quick, bilingual page that answers the four questions a customer actually has — what do you serve, when are you open, where are you, and is it worth the drive.",
      brief: {
        title: "The brief",
        body: [
          "Nahla needed to feel like a real place before a single cup was poured: the room, the pastry, the people behind the counter. The design had to work as hard at 9am on a phone as it does on a laptop.",
          "Every detail — menu, hours, address and story — had to live in one calm page, with the same quality in Arabic and English.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "Reading the menu on a phone",
            body: "Menu lines use dotted leaders, clear prices and short descriptions, so nothing wraps awkwardly or needs pinch-zoom.",
          },
          {
            title: "Bilingual by design",
            body: "Arabic is set properly right-to-left with its own typography and spacing — not a flipped copy of the English.",
          },
          {
            title: "A believable place",
            body: "Real photography, a founder note and a clear visit block give the concept the weight of a café you could walk into.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "Six sections, one clear morning.",
        items: [
          {
            title: "Hero & visit information",
            body: "Opening hours, neighbourhood and a one-tap route to the menu, framed by warm full-bleed photography.",
          },
          {
            title: "Menu & concept note",
            body: "Three menu groups with prices in AED, short descriptions and a clearly labelled concept note.",
          },
          {
            title: "Story & founder signature",
            body: "A short editorial story with three facts and a human signature that builds trust before the visit.",
          },
          {
            title: "Visit panel & gallery",
            body: "Address, opening hours, good-to-know notes and a four-image gallery — all sized for the phone first.",
          },
        ],
      },
    },
    ar: {
      headline: "مقهى الحيّ، كما يجب أن يظهر على شاشة هاتفك.",
      intro:
        "معظم مواقع المقاهي مجرد منيو PDF ورابط إنستغرام. نهلة العكس تمامًا: صفحة دافئة وسريعة وثنائية اللغة تجيب عن الأسئلة الأربعة التي يبحث عنها الزبون فعلًا — ماذا تقدّمون، متى تفتحون، أين أنتم، وهل يستحق المكان الزيارة.",
      brief: {
        title: "الفكرة",
        body: [
          "كان على نهلة أن تبدو مكانًا حقيقيًا قبل أن تُصبّ أول فنجان: الغرفة، المخبوزات، الأشخاص خلف البار. وكان على التصميم أن يعمل بنفس الجودة في التاسعة صباحًا على الهاتف كما على الحاسوب.",
          "كل التفاصيل — المنيو، ساعات العمل، العنوان والحكاية — في صفحة واحدة هادئة، وبنفس الإتقان بالعربية والإنجليزية.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "منيو مريح على الهاتف",
            body: "أسطر المنيو بنقاط وصل وأسعار واضحة ووصف قصير، فلا يلتف النص بشكل غريب ولا يحتاج القارئ إلى تكبير الشاشة.",
          },
          {
            title: "ثنائية اللغة من الأساس",
            body: "العربية مضبوطة من اليمين إلى اليسار بطباعة ومسافات خاصة بها — ليست نسخة معكوسة من الإنجليزية.",
          },
          {
            title: "مكان يبدو حقيقيًا",
            body: "صور فوتوغرافية دافئة، كلمة للمؤسسة، وقسم زيارة واضح يمنح النموذج ثقل مقهى يمكنك دخوله فعلًا.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "ستة أقسام، وصباح واحد واضح.",
        items: [
          {
            title: "الواجهة ومعلومات الزيارة",
            body: "ساعات العمل، الحي، وزر مباشر إلى المنيو، بإطار من الصور الدافئة بعرض الصفحة.",
          },
          {
            title: "المنيو وتنويه النموذج",
            body: "ثلاث مجموعات بأسعار بالدرهم وأوصاف قصيرة، مع تنويه واضح بأنه نموذج تصميم.",
          },
          {
            title: "الحكاية وتوقيع المؤسسة",
            body: "قصة قصيرة بثلاث حقائق وتوقيع إنساني يبني الثقة قبل الزيارة.",
          },
          {
            title: "قسم الزيارة والمعرض",
            body: "العنوان وساعات العمل وملاحظات مفيدة ومعرض من أربع صور — كلها مصممة للهاتف أولًا.",
          },
        ],
      },
    },
  },
  naar: {
    en: {
      headline: "Fire does the talking. The website just sets the table.",
      intro:
        "Naar is a fictional wood-fired restaurant in Al Quoz. The concept leans into ember, smoke and candlelight — then gets out of the way, with a menu and visiting details that are impossible to miss.",
      brief: {
        title: "The brief",
        body: [
          "Fine-dining templates often look the same: black background, tiny centred text, and a menu you have to download. Naar needed the atmosphere of a late dinner without making guests work to find a dish or a phone number.",
          "It also had to feel local: mezze and whole fish beside a fire-led grill, written for Dubai in Arabic and English.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "Darkness with warmth",
            body: "Charcoal surfaces are balanced with cream type and ember-orange accents, so it reads like a dining room rather than a generic dark theme.",
          },
          {
            title: "A menu that sells",
            body: "Dishes are grouped by how people order — mezze, fire, sides, sweets — with AED prices and short, sensory descriptions.",
          },
          {
            title: "One clear next step",
            body: "Hours, location and booking guidance sit together at the end of the page, and are echoed in the hero for anyone in a hurry.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "A room, a flame, and a table waiting.",
        items: [
          {
            title: "Editorial hero",
            body: "A layered image pair — the room and the flame — with an oversized display headline and practical visiting info.",
          },
          {
            title: "Fire-led menu",
            body: "A full concept menu across three groups: mezze and small plates, the grill, and sides and sweets.",
          },
          {
            title: "Kitchen & sourcing story",
            body: "A short narrative about wood, salt and small suppliers, with three factual notes and a wide plating image.",
          },
          {
            title: "Reservations & hours",
            body: "A structured visit panel with opening hours, address, booking guidance and a clear concept disclaimer.",
          },
        ],
      },
    },
    ar: {
      headline: "النار تتحدث. والموقع يجهّز الطاولة فقط.",
      intro:
        "نار مطعم افتراضي على الحطب في القوز. يعتمد النموذج على الجمر والدخان وضوء الشموع، ثم يفسح المجال للمنيو ومعلومات الزيارة لتصل بلا عناء.",
      brief: {
        title: "الفكرة",
        body: [
          "قوالب المطاعم الفاخرة تتشابه كثيرًا: خلفية سوداء، نص صغير في المنتصف، ومنيو عليك تنزيله. احتاجت نار أجواء عشاء متأخر دون أن تُتعب الضيف في البحث عن طبق أو رقم هاتف.",
          "وكان لا بد أن تبدو محلية: مقبلات وسمك كامل بجانب جريل على الحطب، مكتوبة لدبي بالعربية والإنجليزية.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "عتمة فيها دفء",
            body: "أسطح فحمية متوازنة مع خط كريمي ولمسات برتقالية بلون الجمر، فتبدو كقاعة طعام لا كقالب داكن عام.",
          },
          {
            title: "منيو يبيع",
            body: "الأطباق مجمّعة كما يطلب الناس فعلًا — مقبلات، حطب، أطباق جانبية، حلويات — بأسعار بالدرهم وأوصاف قصيرة تستدعي الحواس.",
          },
          {
            title: "خطوة تالية واحدة",
            body: "ساعات العمل والموقع وإرشادات الحجز مجتمعة في نهاية الصفحة، ومعها إشارة سريعة في الواجهة لمن يستعجل.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "قاعة، لهب، وطاولة تنتظر.",
        items: [
          {
            title: "واجهة تحريرية",
            body: "صورتان متداخلتان — القاعة واللهب — مع عنوان استعراضي كبير ومعلومات زيارة عملية.",
          },
          {
            title: "منيو يقوده الحطب",
            body: "منيو نموذج كامل في ثلاث مجموعات: مقبلات وأطباق صغيرة، المشاوي، والأطباق الجانبية والحلويات.",
          },
          {
            title: "حكاية المطبخ والمصادر",
            body: "نص قصير عن الحطب والملح وصغار المورّدين، مع ثلاث حقائق وصورة عريضة للتقديم.",
          },
          {
            title: "الحجوزات وساعات العمل",
            body: "لوحة زيارة منظمة تضم الساعات والعنوان وإرشادات الحجز وتنويهًا واضحًا بأنه نموذج.",
          },
        ],
      },
    },
  },
  "atelier-nord": {
    en: {
      headline: "A lookbook that feels like a rail in good daylight.",
      intro:
        "Atelier Nord is a fictional small-batch clothing label. The concept is built on restraint: a few pieces, natural fabrics, and typography that knows when to step back.",
      brief: {
        title: "The brief",
        body: [
          "The label sells quiet wardrobe staples, so the site could not shout. It needed the confidence of a fashion house and the warmth of a small studio — plus an enquiry route that makes sense for made-to-order pieces.",
          "Everything lives on one page: the collection, a statement, the making, and the way to ask about a piece.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "Editorial pacing",
            body: "A wide cover image, paired looks and a full-width quote give the page the rhythm of a printed lookbook rather than a product grid.",
          },
          {
            title: "Product clarity",
            body: "Each look carries a name, fabric and AED price, so the atmosphere never gets in the way of the information.",
          },
          {
            title: "Restrained motion",
            body: "Hover states, image scale and reveal timing stay subtle, pointed at the clothes rather than the interface.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "Fewer pieces, better cloth, longer wear.",
        items: [
          {
            title: "Cover story",
            body: "An oversized serif title, collection metadata and a wide campaign image set the tone immediately.",
          },
          {
            title: "Lookbook grid",
            body: "Three concept looks in an asymmetric grid with fabric notes and AED prices.",
          },
          {
            title: "Atelier story",
            body: "Three principles — natural fibres, small batches, repair — beside a calm store interior.",
          },
          {
            title: "Enquiry panel",
            body: "A simple three-step made-to-order enquiry with a clear concept disclaimer.",
          },
        ],
      },
    },
    ar: {
      headline: "لوك بوك يشبه رفّ ملابس في ضوء نهار هادئ.",
      intro:
        "أتولييه نور علامة ملابس افتراضية بإنتاج محدود. يقوم النموذج على الاقتصاد في التفاصيل: قطع قليلة، أقمشة طبيعية، وطباعة تعرف متى تتراجع لتترك الملابس تتحدث.",
      brief: {
        title: "الفكرة",
        body: [
          "العلامة تبيع أساسيات هادئة، لذلك لم يكن مسموحًا للموقع أن يصرخ. احتاج ثقة دار أزياء ودفء ورشة صغيرة، مع مسار استفسار منطقي للقطع المصنوعة حسب الطلب.",
          "كل شيء في صفحة واحدة: التشكيلة، البيان، طريقة الصنع، ووسيلة السؤال عن قطعة.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "إيقاع تحريري",
            body: "صورة غلاف عريضة، إطلالتان متجاورتان، واقتباس بعرض الصفحة يمنحان الصفحة إيقاع لوك بوك مطبوع لا شبكة منتجات.",
          },
          {
            title: "وضوح المنتج",
            body: "كل إطلالة تحمل اسمًا وقماشًا وسعرًا بالدرهم، فلا تغطي الأجواء على المعلومة أبدًا.",
          },
          {
            title: "حركة متحفّظة",
            body: "حالات التمرير وتكبير الصور وتوقيت الظهور تبقى خفيفة، موجهة إلى الملابس لا إلى الواجهة.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "قطع أقل، قماش أفضل، عمر أطول.",
        items: [
          {
            title: "قصة الغلاف",
            body: "عنوان كبير بخط سيريف، بيانات التشكيلة، وصورة حملة عريضة تضبط النبرة من اللحظة الأولى.",
          },
          {
            title: "شبكة اللوك بوك",
            body: "ثلاث إطلالات افتراضية في شبكة غير متناظرة مع ملاحظات القماش والأسعار بالدرهم.",
          },
          {
            title: "حكاية الأتولييه",
            body: "ثلاثة مبادئ — ألياف طبيعية، دفعات صغيرة، إصلاح — إلى جانب صورة هادئة لداخل المتجر.",
          },
          {
            title: "لوحة الاستفسار",
            body: "مسار من ثلاث خطوات للاستفسار عن قطعة حسب الطلب، مع تنويه واضح بأنه نموذج تصميم.",
          },
        ],
      },
    },
  },
  sila: {
    en: {
      headline: "Garments you can turn before you buy.",
      intro:
        "Sila is a fictional clothing label built around one idea: let people inspect the garment online. Inside the page sits a 3D fit room — a heavyweight T-shirt and relaxed trousers you can turn, flip, zoom and recolour — followed by a tight editorial collection.",
      brief: {
        title: "The brief",
        body: [
          "Most fashion sites show still images and ask you to imagine the fit. Sila was a chance to add motion and materiality: real garment geometry in a neutral studio, not a spinning product mockup.",
          "Just as important: the page had to stay quick and honest — clear concept labelling, real editorial photography and an enquiry path instead of a pretend checkout.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "A 3D scene with a job",
            body: "The tee and trousers respond to drag, flip, zoom and colour changes. Numbered hotspots call out seams and construction, sizes and measurements sit beside the viewer, and it falls back to a still image for reduced motion or no WebGL.",
          },
          {
            title: "Quiet fashion typography",
            body: "A tight serif display face, mono labels and large imagery place Sila beside independent labels rather than marketplaces.",
          },
          {
            title: "Fast by default",
            body: "Three.js loads only on this route, the scene pauses when off-screen or hidden, and every geometry and listener is cleaned up on exit.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "A fit room, a cloth study, four looks, no fake cart.",
        items: [
          {
            title: "Interactive 3D fit room",
            body: "Procedurally built T-shirt and trousers with ribbed collar, waistband, pockets and creases — turnable, flippable, zoomable, in several colourways each, with hotspots, measurements and size charts.",
          },
          {
            title: "Interactive 3D drape",
            body: "A hand-built parametric cloth surface with real-time folds, cool studio lighting and four colourways you can switch.",
          },
          {
            title: "Collection rail",
            body: "Four concept pieces with AED prices, fabric notes and portrait photography.",
          },
          {
            title: "Cloth & making",
            body: "A tactile fabric section explaining the fictional materials and small-batch approach.",
          },
          {
            title: "Enquiry route",
            body: "A clear made-to-order enquiry path and concept note — no pretend checkout or fake stock counts.",
          },
        ],
      },
    },
    ar: {
      headline: "قطعٌ تديرها بيدك قبل أن تشتريها.",
      intro:
        "صلة علامة ملابس افتراضية تقوم على فكرة واحدة: دع الناس يفحصون القطعة عبر الإنترنت. وداخل الصفحة غرفة قياس ثلاثية الأبعاد — تيشيرت ثقيل الوزن وبنطلون مريح يمكنك تدويرهما وقلبهما وتكبيرهما وتغيير ألوانهما — ثم تتبعها تشكيلة تحريرية مكثفة.",
      brief: {
        title: "الفكرة",
        body: [
          "معظم مواقع الأزياء تعرض صورًا ثابتة وتطلب منك أن تتخيّل المقاس. كانت صلة فرصة لإضافة الحركة والملمس: هندسة قطع حقيقية في استوديو محايد، لا مجسّم منتج يدور بلا معنى.",
          "وبنفس الأهمية: أن تبقى الصفحة سريعة وصادقة — تنويه واضح بأنه نموذج، صور تحريرية حقيقية، ومسار استفسار بدل سلة شراء وهمية.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "مشهد ثلاثي الأبعاد له وظيفة",
            body: "التيشيرت والبنطلون يتفاعلان مع السحب والقلب والتكبير وتغيير اللون. ونقاط معلّمة تبرز الخياطة والبناء، وبجانب العارض المقاسات وجداول الأحجام، مع صورة ثابتة بديلة عند تقليل الحركة أو غياب WebGL.",
          },
          {
            title: "طباعة أزياء هادئة",
            body: "خط سيريف استعراضي محكم، تسميات أحادية المسافة، وصور كبيرة تضع صلة بين العلامات المستقلة لا الأسواق الإلكترونية.",
          },
          {
            title: "سرعة افتراضيًا",
            body: "مكتبة Three.js تُحمَّل في هذه الصفحة فقط، والمشهد يتوقف خارج الشاشة أو عند إخفاء التبويب، وتُنظَّف كل الموارد والاستماعات عند الخروج.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "غرفة قياس، ودراسة قماش، وأربع إطلالات، وبلا سلة وهمية.",
        items: [
          {
            title: "غرفة قياس ثلاثية الأبعاد تفاعلية",
            body: "تيشيرت وبنطلون مبنيان هندسيًا بياقة مضلّعة وخصر وجيوب وكسرات — يمكن تدويرهما وقلبهما وتكبيرهما بدرجات ألوان عديدة لكل قطعة، مع نقاط تفصيل ومقاسات وجداول أحجام.",
          },
          {
            title: "ستارة قماش ثلاثية الأبعاد تفاعلية",
            body: "سطح قماش مبني رياضيًا بطيات حيّة وإضاءة استوديو هادئة وأربع درجات لون يمكن تبديلها.",
          },
          {
            title: "رفّ التشكيلة",
            body: "أربع قطع افتراضية بأسعار بالدرهم وملاحظات عن القماش وصور بورتريه.",
          },
          {
            title: "القماش والصناعة",
            body: "قسم ملموس عن الأقمشة الافتراضية وطريقة الإنتاج بكميات صغيرة.",
          },
          {
            title: "مسار الاستفسار",
            body: "طريق واضح للاستفسار عن قطعة حسب الطلب مع تنويه النموذج — بلا دفع وهمي أو أرقام مخزون مزيفة.",
          },
        ],
      },
    },
  },
  "mada-interiors": {
    en: {
      headline: "Rooms that hold their quiet.",
      intro:
        "Mada is a fictional interior design studio working between warm minimalism and everyday life in Dubai. The site behaves like a well-made portfolio: generous images, short captions, nothing shouting.",
      brief: {
        title: "The brief",
        body: [
          "Interiors studios often bury their work under carousels and full-screen intros. Here it is the opposite: a clear index of spaces, enough detail to understand the thinking, and a simple way to start a project.",
          "The visual system borrows from plaster, oak and late-afternoon light — tactile, warm and never dated.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "Images with room to breathe",
            body: "Asymmetric editorial grids and generous whitespace let each space carry its own mood.",
          },
          {
            title: "A studio voice, not a catalogue",
            body: "Short notes explain materials, light and the client's routine, so projects read like decisions rather than listings.",
          },
          {
            title: "Enquiry without a hard sell",
            body: "A calm three-step process and a single contact point replace long forms and agency jargon.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "Three rooms, one material palette.",
        items: [
          {
            title: "Editorial opening",
            body: "A split hero pairing one interior image with a poetic statement and fictional studio details.",
          },
          {
            title: "Project index",
            body: "Three fictional Dubai spaces with numbered entries, material notes and large photography.",
          },
          {
            title: "Materials & approach",
            body: "A tactile materials strip and a three-step process explaining how the studio works.",
          },
          {
            title: "Consultation panel",
            body: "A compact enquiry block for a first conversation, with bilingual details and concept disclosure.",
          },
        ],
      },
    },
    ar: {
      headline: "غرفٌ تحتفظ بهدوئها.",
      intro:
        "مدى استوديو تصميم داخلي افتراضي يعمل بين البساطة الدافئة والحياة اليومية في دبي. يتصرف الموقع كبورتفوليو مصنوع بعناية: صور سخية، تعليقات قصيرة، ولا شيء يصرخ.",
      brief: {
        title: "الفكرة",
        body: [
          "كثيرًا ما تخفي استوديوهات التصميم أعمالها خلف شرائح متحركة ومقدمات تملأ الشاشة. هنا العكس: فهرس واضح للمساحات، تفاصيل كافية لفهم طريقة التفكير، وطريق بسيط لبدء مشروع.",
          "النظام البصري مستوحى من الجص والبلوط وضوء العصر المتأخر — ملموس ودافئ وغير موزع بمرور الوقت.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "صور تتنفس",
            body: "شبكات تحريرية غير متناظرة ومساحات بيضاء سخية تتيح لكل مكان أن يحمل مزاجه الخاص.",
          },
          {
            title: "صوت استوديو لا كتالوج",
            body: "ملاحظات قصيرة تشرح المواد والضوء وروتين العميل، فتُقرأ المشاريع كقرارات لا كقوائم.",
          },
          {
            title: "استفسار بلا إلحاح بيعي",
            body: "عملية هادئة من ثلاث خطوات ونقطة تواصل واحدة تحلّان محل النماذج الطويلة والمصطلحات المعقدة.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "ثلاث غرف، ولوحة مواد واحدة.",
        items: [
          {
            title: "افتتاحية تحريرية",
            body: "واجهة منقسمة تجمع صورة داخلية واحدة مع عبارة شعرية وتفاصيل استوديو افتراضية.",
          },
          {
            title: "فهرس المشاريع",
            body: "ثلاثة مساحات افتراضية في دبي بمداخل مرقّمة وملاحظات مواد وصور كبيرة.",
          },
          {
            title: "المواد والمنهج",
            body: "شريط مواد ملموس وعملية من ثلاث خطوات تشرح طريقة عمل الاستوديو.",
          },
          {
            title: "لوحة الاستشارة",
            body: "قسم استفسار مختصر لأول حوار، بتفاصيل ثنائية اللغة وتنويه واضح بأنه نموذج.",
          },
        ],
      },
    },
  },
  "nour-clinic": {
    en: {
      headline: "Calm, clear care — before the first appointment.",
      intro:
        "Nour Clinic is a fictional family medicine and dental practice in Jumeirah. The site trades clinical coldness for calm: soft sage tones, real faces, plain-language services and visiting details that are easy to scan.",
      brief: {
        title: "The brief",
        body: [
          "When people look for a clinic, they are often worried or in a hurry. They need to know what is offered, who will see them and how to get there — on a phone, in their own language.",
          "The concept keeps every section short and scannable, with enough warmth to feel human and enough structure to feel dependable.",
        ],
      },
      approach: {
        title: "What I focused on",
        points: [
          {
            title: "Reassurance over decoration",
            body: "Soft greens, generous spacing and clear labels lower the temperature instead of dressing healthcare in corporate blue.",
          },
          {
            title: "Doctors without invented credentials",
            body: "Fictional practitioners are clearly marked as concept characters, with plain descriptions instead of fake awards or numbers.",
          },
          {
            title: "A bilingual appointment journey",
            body: "Services, hours and visiting info work as one continuous flow in both English and Arabic, with an explicit no-real-bookings note.",
          },
        ],
      },
      inside: {
        kicker: "Inside the build",
        title: "A waiting room that feels calm on a screen.",
        items: [
          {
            title: "Welcoming hero",
            body: "A calm opening with three reassurance chips, a walk-in note and a clear route to booking information.",
          },
          {
            title: "Services grid",
            body: "Six common services written in plain language, each in a single short card.",
          },
          {
            title: "Doctor profiles",
            body: "Three fictional practitioners with a portrait, focus area and a plain-language note.",
          },
          {
            title: "Visit & hours",
            body: "Address, opening hours, good-to-know notes and two warm interior images.",
          },
        ],
      },
    },
    ar: {
      headline: "رعاية هادئة وواضحة — قبل الموعد الأول.",
      intro:
        "نور كلينك عيادة افتراضية لطب العائلة والأسنان في جميرا. يستبدل الموقع برودة العيادات بطمأنينة هادئة: درجات أخضر ناعمة، وجوه حقيقية، خدمات بلغة بسيطة، وتفاصيل زيارة تُقرأ بلمحة.",
      brief: {
        title: "الفكرة",
        body: [
          "عندما يبحث الناس عن عيادة، يكونون غالبًا قلقين أو على عجل. يريدون أن يعرفوا الخدمات المتاحة، ومن سيعالجهم، وكيف يصلون — على الهاتف وبلغتهم.",
          "يحافظ النموذج على أقسام قصيرة وسهلة المسح، بدفء يجعلها إنسانية وبنيّة تجعلها موثوقة.",
        ],
      },
      approach: {
        title: "ما ركّزت عليه",
        points: [
          {
            title: "طمأنينة قبل الزينة",
            body: "أخضر ناعم، مسافات سخية، وتسميات واضحة تخفض حرارة التجربة بدل تغليف الرعاية الصحية بأزرق الشركات.",
          },
          {
            title: "أطباء بلا شهادات مفبركة",
            body: "الأطباء الافتراضيون موسومون بوضوح كشخصيات نموذج، بأوصاف بسيطة بدل جوائز أو أرقام مختلقة.",
          },
          {
            title: "مسار موعد ثنائي اللغة",
            body: "الخدمات والساعات ومعلومات الزيارة تسير كتدفق واحد بالعربية والإنجليزية، مع تنويه صريح بعدم وجود حجوزات حقيقية.",
          },
        ],
      },
      inside: {
        kicker: "داخل التصميم",
        title: "غرفة انتظار هادئة على الشاشة.",
        items: [
          {
            title: "واجهة مُطمئنة",
            body: "افتتاحية هادئة بثلاث شارات طمأنينة وملاحظة عن الزيارة بدون موعد ومسار واضح لمعلومات الحجز.",
          },
          {
            title: "شبكة الخدمات",
            body: "ست خدمات شائعة بلغة بسيطة، كل واحدة في بطاقة قصيرة.",
          },
          {
            title: "ملفات الأطباء",
            body: "ثلاث شخصيات افتراضية بصور بورتريه ومجال تركيز ووصف بلغة مفهومة.",
          },
          {
            title: "الزيارة والساعات",
            body: "العنوان وساعات العمل وملاحظات مفيدة وصورتان داخليتان دافئتان.",
          },
        ],
      },
    },
  },
};

export function getWorkCase(slug: string) {
  return workCases[slug];
}
