/**
 * Copyright © 2026 Abdo Osmani (AbdoLabs). All rights reserved.
 * Designed and developed by Abdo Osmani.
 * Unauthorized copying, redistribution, resale or reuse is prohibited.
 * https://abdolabs.studio
 */

export type TemplateStatus = "free" | "studio" | "concept";

export type TemplateCategory =
  | "Portfolio"
  | "Travel"
  | "Ecommerce"
  | "3D"
  | "Agency"
  | "Wellness"
  | "SaaS"
  | "Fintech"
  | "Music";

export type TemplateFormat =
  "HTML + CSS + JS" | "React + Vite" | "React + Three.js" | "In development";

export interface TemplateLicense {
  name: string;
  url: string;
  baseDesign: string;
  baseUrl: string;
  author: string;
}

export interface Template {
  slug: string;
  title: string;
  category: TemplateCategory;
  tagline: string;
  description: string;
  year: number;
  format: TemplateFormat;
  status: TemplateStatus;
  cover: string;
  preview?: string;
  license?: TemplateLicense;
  accent: string;
  index: string;
  featured?: boolean;
  motion: string[];
  sections: string[];
}

export const templates: Template[] = [
  {
    slug: "solace",
    title: "Solace",
    category: "Travel",
    tagline: "A coastal travel journal for the long way around.",
    description:
      "Solace follows a single road down the coast and gives each stop room to breathe. Full-screen opening scenes, alternating spotlights and a horizontal postcard gallery turn an itinerary into a printed travelogue. Built for small hotels, slow-travel editors and place-led brands that want atmosphere before a booking button.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/solace.jpg",
    preview: "/preview/solace/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Story",
      baseUrl: "https://html5up.net/story",
      author: "HTML5 UP",
    },
    accent: "#007bff",
    index: "01",
    featured: true,
    motion: [
      "Full-screen opening scene",
      "Alternating spotlight reveals",
      "Scroll-triggered image fades",
      "Lightbox postcard gallery",
    ],
    sections: [
      "Opening plate",
      "Route spotlights",
      "Postcard gallery",
      "Field notes",
      "Enquiry",
      "Footer",
    ],
  },
  {
    slug: "monolith",
    title: "Monolith",
    category: "Portfolio",
    tagline:
      "An architecture portfolio built around weight, light and material.",
    description:
      "Monolith uses a compact full-screen index as a front door, then opens each chapter as a layered panel over a fixed atmospheric field. The pace is slow and deliberate, with restrained type and a brass accent. Made for architecture, interiors and material-led practices whose work needs silence around it.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/monolith.jpg",
    preview: "/preview/monolith/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Dimension",
      baseUrl: "https://html5up.net/dimension",
      author: "HTML5 UP",
    },
    accent: "#00e0ff",
    index: "02",
    featured: true,
    motion: [
      "Fixed atmospheric background",
      "Panel chapter transitions",
      "Staggered intro fades",
      "Hover state on index",
    ],
    sections: ["Index", "Intro", "Selected work", "About", "Contact", "Footer"],
  },
  {
    slug: "parallax",
    title: "Parallax",
    category: "Agency",
    tagline: "A spatial design studio that treats the browser like a room.",
    description:
      "Parallax is built for studios working across identity, 3D and physical space. A fixed sidebar anchors the navigation while the page moves through a full-screen intro, three project spotlights and a capability grid. The deep teal field and orange highlights give the layout a precise, architectural feel.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/parallax.jpg",
    preview: "/preview/parallax/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Hyperspace",
      baseUrl: "https://html5up.net/hyperspace",
      author: "HTML5 UP",
    },
    accent: "#1e40af",
    index: "03",
    featured: true,
    motion: [
      "Fixed sidebar navigation",
      "Full-screen intro fade",
      "Project spotlight reveals",
      "Staggered capability grid",
    ],
    sections: [
      "Studio intro",
      "Selected projects",
      "What we build",
      "Contact",
      "Footer",
    ],
  },
  {
    slug: "frame",
    title: "Frame",
    category: "Portfolio",
    tagline: "A photography portfolio where the work takes the whole frame.",
    description:
      "Frame is a gallery-first portfolio with a single image stage and a quiet thumbnail rail. Selecting a photograph swaps the full-screen view without leaving the page, while a small caption system keeps the series legible. Built for photographers, art directors and visual collections that want the work to do the talking.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/frame.jpg",
    preview: "/preview/frame/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Lens",
      baseUrl: "https://html5up.net/lens",
      author: "HTML5 UP",
    },
    accent: "#007bff",
    index: "04",
    motion: [
      "Full-screen image stage",
      "Thumbnail selection",
      "Crossfade between frames",
      "Minimal caption reveal",
    ],
    sections: ["Image viewer", "Thumbnail rail", "Captions", "Studio footer"],
  },
  {
    slug: "pivot",
    title: "Pivot",
    category: "Agency",
    tagline: "A brand systems studio for organisations in transition.",
    description:
      "Pivot is structured as a set of arguments rather than a stack of service cards. The page moves through a manifesto, four disciplines and two case studies, using oversized type, orange panels and a gallery rhythm. It is built for strategy, identity and digital teams that need to show how the pieces hold together.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/pivot.jpg",
    preview: "/preview/pivot/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Paradigm Shift",
      baseUrl: "https://html5up.net/paradigm-shift",
      author: "HTML5 UP",
    },
    accent: "#00e0ff",
    index: "05",
    motion: [
      "Oversized type reveals",
      "Orange full-bleed panels",
      "Scroll-linked section marks",
      "Gallery lightbox",
    ],
    sections: [
      "Manifesto",
      "What we make",
      "Selected systems",
      "Contact",
      "Footer",
    ],
  },
  {
    slug: "signal",
    title: "Signal",
    category: "Music",
    tagline: "An independent record label with a live-wire visual system.",
    description:
      "Signal puts the roster first: three release spotlights, original album artwork and a lime accent against a near-black field. The layout moves from a full-screen statement into artist releases, a production process and a demo call. Made for labels, musicians and music platforms that want a page with its own tempo.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/signal.jpg",
    preview: "/preview/signal/index.html",
    license: {
      name: "CC BY 3.0",
      url: "https://creativecommons.org/licenses/by/3.0/",
      baseDesign: "Spectral",
      baseUrl: "https://html5up.net/spectral",
      author: "HTML5 UP",
    },
    accent: "#1e40af",
    index: "06",
    motion: [
      "Full-screen banner",
      "Release spotlight reveals",
      "Sticky navigation",
      "Hover states on artwork",
    ],
    sections: [
      "Banner",
      "The label",
      "Release roster",
      "What we do",
      "Demos",
      "Footer",
    ],
  },
  {
    slug: "mercer",
    title: "Mercer",
    category: "Ecommerce",
    tagline: "A homeware shop built around useful things, made slowly.",
    description:
      "Mercer is a warm, editorial shop template with a product grid, category filters and a quiet story section. Original SVG objects replace demo photography, and the cream, terracotta and ink palette keeps the page tactile. Built for small-batch makers, homeware brands and independent retailers.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "free",
    cover: "/covers/mercer.jpg",
    preview: "/preview/mercer/index.html",
    license: {
      name: "MIT",
      url: "https://opensource.org/license/mit",
      baseDesign: "Shop Homepage",
      baseUrl: "https://startbootstrap.com/template/shop-homepage",
      author: "Start Bootstrap",
    },
    accent: "#007bff",
    index: "07",
    motion: [
      "Sticky shop navigation",
      "Product card hover states",
      "Category filtering",
      "Reveal on scroll",
    ],
    sections: [
      "Shop hero",
      "Product grid",
      "Our approach",
      "Journal",
      "Newsletter",
      "Footer",
    ],
  },
  {
    slug: "archer",
    title: "Archer",
    category: "Travel",
    tagline: "Private aviation, shaped around your own pace.",
    description:
      "Archer is a cinematic private-jet charter page built around a full-bleed aircraft hero, a warm editorial palette and a measured scroll. The page moves from an opening flight image into service chapters, an aircraft spotlight and an enquiry close.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "studio",
    cover: "/covers/archer.jpg",
    preview: "/preview/archer/index.html",
    accent: "#00e0ff",
    index: "08",
    motion: [
      "Full-bleed image hero",
      "Scroll-linked image parallax",
      "Editorial section reveals",
      "Enquiry close",
    ],
    sections: [
      "Flight opener",
      "Your space",
      "Every detail",
      "Your world",
      "Testimonials",
      "Enquiry",
      "Footer",
    ],
  },
  {
    slug: "mirage",
    title: "Mirage",
    category: "Portfolio",
    tagline: "A single-take film studio in one continuous frame.",
    description:
      "Mirage treats the page as a film strip: a rain-soaked street plate, a title that assembles in the frame, and scroll-scrubbed reveals that keep the same take moving.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "studio",
    cover: "/covers/mirage.jpg",
    preview: "/preview/mirage/index.html",
    accent: "#1e40af",
    index: "09",
    motion: [
      "Scroll-scrubbed video plate",
      "Rotated reveal wipes",
      "Frame-bank fallback",
      "Title assembly",
    ],
    sections: [
      "Opening plate",
      "Studio statement",
      "Selected work",
      "Approach",
      "Contact",
    ],
  },
  {
    slug: "axiom",
    title: "Axiom R9",
    category: "Ecommerce",
    tagline: "A hand-laid road bike, reduced to its essence.",
    description:
      "Axiom R9 is a product story for a 6.1 kg hand-built road bike. Full-screen macro footage, a floating specification panel and scroll-driven assembly sequences give the page the feel of a workshop rather than a catalog.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "studio",
    cover: "/covers/axiom.jpg",
    preview: "/preview/axiom/index.html",
    accent: "#007bff",
    index: "10",
    motion: [
      "Scroll-scrubbed product footage",
      "Frame-sequence assembly",
      "Floating spec panel",
      "Cutout reveal",
    ],
    sections: [
      "Hero",
      "Frame",
      "Wheel",
      "Specification",
      "Built to order",
      "Footer",
    ],
  },
  {
    slug: "hanbit-korea",
    title: "Hanbit Korea",
    category: "Travel",
    tagline: "Ten days of slow light across Korea.",
    description:
      "Hanbit Korea is a small-group travel page with a layered mountain hero, a polaroid video strip and a timeline that moves from Seoul to Busan. The type and pace are deliberately unhurried.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "studio",
    cover: "/covers/hanbit-korea.jpg",
    preview: "/preview/hanbit-korea/index.html",
    accent: "#00e0ff",
    index: "11",
    motion: [
      "Layered parallax hero",
      "Polaroid video strip",
      "Timeline reveals",
      "Marquee ribbon",
    ],
    sections: [
      "Hero",
      "About the journey",
      "What's included",
      "Come with us",
      "Footer",
    ],
  },
  {
    slug: "orven",
    title: "Orven",
    category: "Ecommerce",
    tagline: "Precision optics, engineered for crystal vision.",
    description:
      "Orven is a scroll-scrubbed eyewear launch: two product films, a split-reveal type system and specification panels that travel with the scroll. The black field and cool lens reflections keep the focus on the product.",
    year: 2026,
    format: "HTML + CSS + JS",
    status: "studio",
    cover: "/covers/orven.jpg",
    preview: "/preview/orven/index.html",
    accent: "#1e40af",
    index: "12",
    motion: [
      "Scroll-scrubbed video crossfade",
      "Split-word reveals",
      "Feature panel travel",
      "Difference-blend UI",
    ],
    sections: ["Hero film", "Clarity", "Frame", "Drop", "Footer"],
  },
  {
    slug: "morphos",
    title: "Morphos",
    category: "3D",
    tagline: "A human face assembled from thousands of particles.",
    description:
      "Morphos is a WebGL particle study that resolves a human face from a field of glowing points, then lets the form drift and reform as the pointer moves.",
    year: 2026,
    format: "React + Three.js",
    status: "studio",
    cover: "/covers/morphos.jpg",
    preview: "/preview/morphos/index.html",
    accent: "#007bff",
    index: "13",
    motion: [
      "Three.js particle field",
      "Pointer-driven morph",
      "Glowing diamond textures",
      "Ambient drift",
    ],
    sections: ["Particle hero", "Overlay copy", "Navigation", "Footer"],
  },
  {
    slug: "rune",
    title: "Rune",
    category: "Portfolio",
    tagline: "A 3D creator with a portfolio that lands hard.",
    description:
      "Rune is a bold personal portfolio with oversized gradient type, a floating character portrait, a scroll-driven project marquee and stacked case-study cards.",
    year: 2026,
    format: "React + Vite",
    status: "studio",
    cover: "/covers/rune.jpg",
    preview: "/preview/rune/index.html",
    accent: "#00e0ff",
    index: "14",
    motion: [
      "Oversized type reveal",
      "Magnetic portrait",
      "Scroll-driven marquee",
      "Stacked project cards",
    ],
    sections: ["Hero", "Marquee", "About", "Services", "Projects", "Footer"],
  },
  {
    slug: "nocturne",
    title: "Nocturne",
    category: "Agency",
    tagline: "A studio that works after hours.",
    description:
      "A dark, editorial direction for an independent agency. Built around a single circular mark, oversized serif type and a grid that feels like a printed page after midnight. Currently in development as a AbdoLabs studio concept.",
    year: 2026,
    format: "In development",
    status: "concept",
    cover: "/covers/nocturne.svg",
    accent: "#1e40af",
    index: "15",
    motion: ["Editorial grid", "Circular mark", "Slow reveals"],
    sections: ["Opener", "Manifesto", "Selected work", "Contact"],
  },
  {
    slug: "serein",
    title: "Serein",
    category: "Wellness",
    tagline: "A softer way into a daily ritual.",
    description:
      "Serein is a wellness direction built on warm paper tones, soft gradients and a pace that refuses to rush. A concept for brands that want their website to feel like the product: calm, tactile and considered.",
    year: 2026,
    format: "In development",
    status: "concept",
    cover: "/covers/serein.svg",
    accent: "#007bff",
    index: "16",
    motion: ["Soft gradients", "Wave lines", "Slow fade"],
    sections: ["Ritual opener", "Ingredients", "Routine", "Shop"],
  },
  {
    slug: "kite",
    title: "Kite",
    category: "SaaS",
    tagline: "One clear scroll to explain the product.",
    description:
      "Kite is a SaaS concept that treats the landing page like a demonstration. A bold grid, one primary object and a short sequence of proof points are designed to explain the product before the visitor has to ask.",
    year: 2026,
    format: "In development",
    status: "concept",
    cover: "/covers/kite.svg",
    accent: "#00e0ff",
    index: "17",
    motion: ["Grid reveal", "Object focus", "Scroll-linked proof"],
    sections: ["Product opener", "How it works", "Proof", "Pricing"],
  },
  {
    slug: "atlas",
    title: "Atlas",
    category: "Fintech",
    tagline: "Data with a pulse.",
    description:
      "Atlas turns financial data into a visual language: signal lines, dark green fields and a typographic hierarchy that stays legible under pressure. A concept for products that need to feel precise without feeling cold.",
    year: 2026,
    format: "In development",
    status: "concept",
    cover: "/covers/atlas.svg",
    accent: "#1e40af",
    index: "18",
    motion: ["Data lines", "Signal reveal", "Grid rhythm"],
    sections: ["Signal opener", "Dashboard", "Method", "Access"],
  },
  {
    slug: "halo",
    title: "Halo",
    category: "3D",
    tagline: "An object you can almost touch.",
    description:
      "Halo is a 3D concept built around a single luminous object. The page uses a dark violet field, a slow orbital movement and generous negative space to make the object feel physical before a single word is read.",
    year: 2026,
    format: "In development",
    status: "concept",
    cover: "/covers/halo.svg",
    accent: "#007bff",
    index: "19",
    motion: ["Orbital object", "Light field", "Pointer tilt"],
    sections: ["Object opener", "Material", "Interaction", "Waitlist"],
  },
];

export const categories: TemplateCategory[] = [
  "Portfolio",
  "Travel",
  "Ecommerce",
  "Agency",
  "3D",
  "Wellness",
  "SaaS",
  "Fintech",
  "Music",
];

export const freeTemplates = templates.filter(
  (template) => template.status === "free",
);
export const studioTemplates = templates.filter(
  (template) => template.status === "studio",
);
export const conceptTemplates = templates.filter(
  (template) => template.status === "concept",
);
export const featuredTemplates = templates.filter(
  (template) => template.featured,
);

export function getTemplate(slug: string) {
  return templates.find((template) => template.slug === slug);
}

export function getNextTemplate(slug: string) {
  const index = templates.findIndex((template) => template.slug === slug);
  return templates[(index + 1) % templates.length];
}
