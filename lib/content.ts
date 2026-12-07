// All copy and data for the Concord Plus site lives here.
// Source: concordplus.ha-management.net

export const company = {
  name: "Concord Plus",
  tagline: "MEP · Finishing · Infrastructure",
  phone: "+20 122 562 3058",
  phoneHref: "tel:+201225623058",
  whatsapp: "https://wa.me/201225623058",
  emails: ["info@concordplus-eg.com", "emad@concordplus-eg.com"],
  address:
    "Unit 5, Building 556, 21 Street – Midan Al Nafoura, off 9 Street, Al Mokattam, Cairo, Egypt",
  mapsUrl:
    "https://maps.google.com/?q=Midan+Al+Nafoura,+Al+Mokattam,+Cairo,+Egypt",
  linkedin: "https://www.linkedin.com/company/construction-mep-finishing/",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services", count: "06" },
  { label: "Projects", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Executed", href: "#executed" },
];

export const heroStats = [
  { value: 26, suffix: "+", label: "Villas handed over" },
  { value: 12, suffix: "", label: "Villas finished for Emaar" },
  { value: 7, suffix: "+", label: "Partner developers" },
  { text: "MEP", label: "Finishing · Infrastructure" },
];

export const partners = [
  { name: "Emaar Misr", style: "sans" },
  { name: "Eden", style: "serif" },
  { name: "Waterland", style: "sans-light" },
  { name: "KHARAFI NATIONAL", style: "mono" },
  { name: "United Engineers", style: "sans" },
  { name: "Kelany", style: "serif" },
  { name: "GEOTECH", style: "wide" },
] as const;

export const about = {
  lead: "From the first sketch to the final key.",
  body: "Concord Plus is an Egyptian construction and design company specialised in MEP works, high-end finishing and infrastructure solutions. Our architects, interior designers and engineers deliver spaces that match each client's needs, vision and site conditions.",
  vision:
    "To reach the highest levels of professionalism and leadership in construction and architecture — producing creatively unique designs, providing leading construction services across the region and expanding beyond its borders.",
  mission:
    "Providing a unique model for an international-standard partnership within the framework of construction and architectural consultation, design and development.",
};

export const services = [
  {
    n: "01",
    tag: "Design",
    title: "Architecture & Interior Design",
    text: "Concept design, 3D visualisation, detailed drawings and full construction documents for residential, commercial and hospitality spaces.",
    chips: ["Residential", "Commercial", "Hospitality", "3D Visualisation"],
    image: "/images/about-sketch.jpg",
  },
  {
    n: "02",
    tag: "Finish",
    title: "High-End Finishing",
    text: "Marble and ceramic flooring, engineered wood, gypsum works and painting — executed up to snagging and de-snagging for handover.",
    chips: ["Marble", "Engineered wood", "Ceramic", "Painting"],
    image: "/images/int-bedroom-3.jpg",
  },
  {
    n: "03",
    tag: "Build",
    title: "Implementation & Construction",
    text: "Turning approved designs into reality, including decorative walls, gates, fences and full building works.",
    chips: ["Decorative walls", "Gates & fences", "Building works"],
    image: "/images/ext-villa-2.jpg",
  },
  {
    n: "04",
    tag: "MEP",
    title: "MEP Works",
    text: "Mechanical, electrical and plumbing installations, including concealed air-conditioning works for villas and apartments.",
    chips: ["Mechanical", "Electrical", "Plumbing", "Concealed A/C"],
    image: "/images/fin-office.jpg",
  },
  {
    n: "05",
    tag: "Infra",
    title: "Infrastructure & External Works",
    text: "Roads, water, irrigation and sewage networks, landscaping and external works for new and existing developments.",
    chips: ["Roads", "Water & irrigation", "Sewage", "Landscape"],
    image: "/images/ext-garden-1.jpg",
  },
  {
    n: "06",
    tag: "Supervise",
    title: "Supervision & Restoration",
    text: "On-site engineering supervision that protects quality and schedule, plus restoration and maintenance of existing buildings.",
    chips: ["Quality control", "Restoration", "Maintenance"],
    image: "/images/int-living-3.jpg",
  },
];

export type ProjectCategory = "Residential" | "Commercial" | "Exterior";

export const projects: {
  title: string;
  category: ProjectCategory;
  image: string;
  alt: string;
}[] = [
  { title: "Corporate Reception", category: "Commercial", image: "/images/int-reception.jpg", alt: "Corporate reception with marble desk" },
  { title: "Family Living", category: "Residential", image: "/images/int-living-2.jpg", alt: "Living room with wood panelling" },
  { title: "Modern Villa — Night View", category: "Exterior", image: "/images/ext-villa-night-2.jpg", alt: "Modern villa facade lit at dusk" },
  { title: "Marble Lobby", category: "Commercial", image: "/images/int-marble-hall.jpg", alt: "Marble lobby with wooden canopy" },
  { title: "Master Bedroom", category: "Residential", image: "/images/int-bedroom-1.jpg", alt: "Master bedroom in grey tones" },
  { title: "Private Villa Facade", category: "Exterior", image: "/images/ext-villa-1.jpg", alt: "Villa facade with wood and stone cladding" },
  { title: "Bakery & Café", category: "Commercial", image: "/images/int-stair.jpg", alt: "Bakery interior with lit staircase" },
  { title: "Home Office", category: "Residential", image: "/images/int-office.jpg", alt: "Home office with glass partition" },
  { title: "Garden & Outdoor Dining", category: "Exterior", image: "/images/ext-garden-2.jpg", alt: "Garden terrace with dining area" },
];

export const process = [
  { step: "01", label: "Listen", title: "Listen & Survey", text: "We study your needs, vision and budget, and survey the site conditions accurately." },
  { step: "02", label: "Design", title: "Concept & 3D Design", text: "Our designers propose concepts and realistic 3D renders until the design is approved." },
  { step: "03", label: "Document", title: "Detailed Drawings", text: "The approved concept becomes detailed drawings and final construction documents." },
  { step: "04", label: "Handover", title: "Execution & Handover", text: "Our teams execute finishing and MEP works, then snag and de-snag every detail before handing over the keys." },
];

export const ceo = {
  name: "Eng. Emad Zayed",
  role: "Chief Executive Officer, Concord Plus",
  short: "CEO, Concord Plus",
  photo: "/images/ceo-emad-zayed.jpg",
  quote:
    "Every space we deliver carries our name. From the first drawing to handover, we hold ourselves to one standard — quality that is non-negotiable. That commitment is how we earn the trust of every client and partner we work with.",
  pull: "From the first drawing to handover, we hold ourselves to one standard — quality that is non-negotiable.",
};

export const executed = [
  { badge: "Own project", title: "Cairo Gate", ref: "PKG#45F", text: "Remaining finishing and MEP works for villas 56, 57, 58, 84, 85 & 86.", image: "/images/fin-stair.jpg", alt: "Marble staircase" },
  { badge: "Own project", title: "Belle Vie", ref: "BP#56D", text: "Remaining finishes and MEP works for Parcel 5 & Club Residence villas V19 – V24.", image: "/images/fin-wood-1.jpg", alt: "Engineered wood flooring" },
  { badge: "With Eden", title: "Celesta Hills", ref: "26 villas", text: "Finishing works handed over to Emaar's clients for around 26 villas, plus concealed A/C works for 11 villas.", image: "/images/fin-marble-1.jpg", alt: "Marble flooring" },
  { badge: "With Eden", title: "Fountain Side & Village Z3", ref: "5 apartments", text: "Complete finishing works for apartments #203, #302, #503, #403 and #201.", image: "/images/fin-bath.jpg", alt: "Ceramic bathroom" },
  { badge: "With Eden", title: "Fourteen — Building 5", ref: "Unit G-02", text: "Defects-liability-period (DLP) works in unit G-02.", image: "/images/fin-hall.jpg", alt: "Finished hall" },
  { badge: "Main contract", title: "Z1 Gates & Fences — UTC", ref: "1,160 m fence", text: "Decorative entrance gates with a 70 m fence, a 180 m equestrian fence around the Polo Club and a 1,160 m rock & steel boundary fence.", image: "/images/fin-ext.jpg", alt: "External interlock works" },
];

export const faqs = [
  {
    q: "What services does Concord Plus provide?",
    a: "Architecture and interior design, high-end finishing, implementation and construction, MEP works, infrastructure and external works, plus engineering supervision and restoration — all under one roof.",
  },
  {
    q: "What types of projects do you take on?",
    a: "Residential, commercial and hospitality spaces — from villas and apartments to receptions, offices, cafés and full external works for new and existing developments.",
  },
  {
    q: "Do you handle MEP and air-conditioning works?",
    a: "Yes. Our teams carry out mechanical, electrical and plumbing installations, including concealed air-conditioning works for villas and apartments.",
  },
  {
    q: "Who have you worked with?",
    a: "We have executed finishing and MEP works across Emaar Misr's flagship developments — independently and in partnership with Eden — and work alongside developers and contractors including Waterland, Kharafi National, United Engineers, Kelany and Geotech.",
  },
  {
    q: "How does a project start?",
    a: "We listen to your needs, vision and budget and survey the site. From there we move to concept and 3D design, detailed drawings, and finally execution and handover — with engineering supervision at every stage.",
  },
];
