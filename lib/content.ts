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

export const emaarVillaStat = { value: 50, suffix: "+", label: "Villas finished for Emaar Misr" };
export const celestaHillsVillaStat = { value: 70, suffix: "+", label: "Villas handed over at Celesta Hills" };

export const heroFilm = {
  desktop: "/video/concord-blueprint-to-reality-desktop.mp4",
  mobile: "/video/concord-blueprint-to-reality-mobile.mp4",
};

export const heroStats = [
  celestaHillsVillaStat,
  emaarVillaStat,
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
    image: "/images/projects/pkg-48a-45f/glass-staircase-from-entry.webp",
  },
  {
    n: "02",
    tag: "Finish",
    title: "High-End Finishing",
    text: "Marble and ceramic flooring, engineered wood, gypsum works and painting — executed up to snagging and de-snagging for handover.",
    chips: ["Marble", "Engineered wood", "Ceramic", "Painting"],
    image: "/images/site/site-lobby-lift.jpg",
  },
  {
    n: "03",
    tag: "Build",
    title: "Implementation & Construction",
    text: "Turning approved designs into reality, including decorative walls, gates, fences and full building works.",
    chips: ["Decorative walls", "Gates & fences", "Building works"],
    image: "/images/site/build-villa-1.jpg",
  },
  {
    n: "04",
    tag: "MEP",
    title: "MEP Works",
    text: "Mechanical, electrical and plumbing installations, including concealed air-conditioning works for villas and apartments.",
    chips: ["Mechanical", "Electrical", "Plumbing", "Concealed A/C"],
    image: "/images/site/mep-water-manifold.jpg",
  },
  {
    n: "05",
    tag: "Infra",
    title: "Infrastructure & External Works",
    text: "Roads, water, irrigation and sewage networks, landscaping and external works for new and existing developments.",
    chips: ["Roads", "Water & irrigation", "Sewage", "Landscape"],
    image: "/images/projects/pkg-49c/glazed-entry-and-access-ramp.webp",
  },
  {
    n: "06",
    tag: "Supervise",
    title: "Supervision & Restoration",
    text: "On-site engineering supervision that protects quality and schedule, plus restoration and maintenance of existing buildings.",
    chips: ["Quality control", "Restoration", "Maintenance"],
    image: "/images/projects/pkg-49c/daylit-corridor-before-handover.webp",
  },
];

export type ProjectCategory = "Residential" | "Commercial" | "Exterior";

export const projects: {
  title: string;
  category: ProjectCategory;
  position?: string;
  image: string;
  alt: string;
}[] = [
  { title: "Lobby Lounge", position: "center 65%", category: "Residential", image: "/images/projects/pkg-49c/sunlit-lobby-lounge.webp", alt: "Sunlit lobby with a curved sofa, potted plant and framed artwork" },
  { title: "Open-Plan Living Area", category: "Residential", image: "/images/projects/pkg-48a-45f/open-plan-tiled-living-room.webp", alt: "Open-plan room with polished tiles and a bank of glazed doors" },
  { title: "Corner Villa", category: "Exterior", image: "/images/projects/pkg-56d/villa-corner-elevations.webp", alt: "Corner villa with banded stone-effect cladding and recessed balconies" },
  { title: "Stone Staircase", category: "Residential", image: "/images/projects/pkg-48a-45f/stone-staircase-and-glass-rail.webp", alt: "Stone staircase with glass rails rising toward a skylight" },
  { title: "Sports Club Vanity", position: "center 70%", category: "Commercial", image: "/images/projects/pkg-238/three-basin-washroom-vanity.webp", alt: "Floating three-basin vanity with chrome taps and recessed ceiling lights" },
  { title: "Villa Facades", position: "center 67%", category: "Exterior", image: "/images/projects/pkg-56d/villa-row-finished-facades.webp", alt: "Row of cream villa facades with projecting bays and white trim" },
  { title: "Sports Club Washrooms", category: "Commercial", image: "/images/projects/pkg-238/washroom-entry-and-cubicles.webp", alt: "Tiled washroom entry with a floating vanity on the left and cubicle openings on the right" },
  { title: "Wood-Look Flooring", position: "center 80%", category: "Residential", image: "/images/projects/pkg-48a-45f/sunlit-room-with-wood-flooring.webp", alt: "Wood-look flooring in a sunlit room with a wide window overlooking landscaped grounds" },
  { title: "Glass Balcony", category: "Exterior", image: "/images/projects/pkg-48a-45f/glass-balcony-corner.webp", alt: "Glazed corner balustrade above a tiled balcony overlooking landscaped grounds" },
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
  quote:
    "Every space we deliver carries our name. From the first drawing to handover, we hold ourselves to one standard — quality that is non-negotiable. That commitment is how we earn the trust of every client and partner we work with.",
  pull: "From the first drawing to handover, we hold ourselves to one standard — quality that is non-negotiable.",
};

export type ExecutedProject = {
  badge: string;
  title: string;
  ref: string;
  pkg: string | null;
  text: string;
  additionalWork?: string;
  image: string;
  alt: string;
  gallery: { src: string; alt: string; caption?: string }[];
  video?: string;
};

const cairoGateGallery: ExecutedProject["gallery"] = [
  { src: "/images/projects/pkg-48a-45f/sunlit-room-with-wood-flooring.webp", alt: "Wood-look flooring in a sunlit room with a wide window overlooking landscaped grounds" },
  { src: "/images/projects/pkg-48a-45f/open-plan-tiled-living-room.webp", alt: "Open-plan room with polished tiles and a bank of glazed doors" },
  { src: "/images/projects/pkg-48a-45f/glass-balustrade-landing.webp", alt: "Tiled upper landing with a glass balustrade around the stair opening" },
  { src: "/images/projects/pkg-48a-45f/stone-staircase-and-glass-rail.webp", alt: "Stone staircase with glass rails rising toward a skylight" },
  { src: "/images/projects/pkg-48a-45f/glass-staircase-from-entry.webp", alt: "Glass-balustraded staircase viewed from the tiled entrance hall" },
  { src: "/images/projects/pkg-48a-45f/living-room-floor-transition.webp", alt: "White opening framing a wood-look floor and a glazed living area" },
  { src: "/images/projects/pkg-48a-45f/wood-floor-to-tiled-hall.webp", alt: "Wood-look floorboards running toward a doorway at the back of the room" },
  { src: "/images/projects/pkg-48a-45f/tiled-corridor-and-wood-doors.webp", alt: "Narrow tiled corridor lined with timber-finished door frames" },
  { src: "/images/projects/pkg-48a-45f/timber-door-and-surround.webp", alt: "Flush timber-finished door set into a matching frame" },
  { src: "/images/projects/pkg-48a-45f/open-timber-door.webp", alt: "Open timber-finished door with a silver lever handle and matching frame" },
  { src: "/images/projects/pkg-48a-45f/covered-terrace-with-glass-rail.webp", alt: "Covered tiled terrace with a glass railing overlooking neighboring buildings" },
  { src: "/images/projects/pkg-48a-45f/glass-balcony-corner.webp", alt: "Glazed corner balustrade above a tiled balcony overlooking landscaped grounds" },
  { src: "/images/projects/pkg-48a-45f/bathroom-tub-and-floating-vanity.webp", alt: "Tiled bathroom with a bathtub, wall-hung toilet and floating vanity" },
  { src: "/images/projects/pkg-48a-45f/bathroom-with-tub-and-frosted-glass.webp", alt: "Warm-lit bathroom with a tiled bathtub surround and a frosted-glass partition" },
  { src: "/images/projects/pkg-48a-45f/long-bathroom-vanity-and-shower.webp", alt: "Long floating vanity along a tiled bathroom wall opposite a high window" },
  { src: "/images/projects/pkg-48a-45f/shower-handset-under-window.webp", alt: "Chrome shower handset and hose beside a high window in a tiled shower" },
  { src: "/images/projects/pkg-48a-45f/tiled-shower-alcove.webp", alt: "Narrow tiled shower alcove with wall fittings and a square floor drain" },
  { src: "/images/projects/pkg-48a-45f/rectangular-basin-and-wall-tile.webp", alt: "Rectangular white basin and chrome tap against two-tone bathroom wall tiles" },
  { src: "/images/projects/pkg-48a-45f/recessed-tiled-wall-niche.webp", alt: "Tall recessed wall niche finished in gray tile" },
];

const belleVieGallery: ExecutedProject["gallery"] = [
  { src: "/images/projects/pkg-56d/villa-row-finished-facades.webp", alt: "Row of cream villa facades with projecting bays and white trim" },
  { src: "/images/projects/pkg-56d/villa-corner-elevations.webp", alt: "Corner villa with banded stone-effect cladding and recessed balconies" },
  { src: "/images/projects/pkg-56d/villa-facade-banding.webp", alt: "Horizontal bands of pale cladding beneath cream render on a villa side wall" },
  { src: "/images/projects/pkg-56d/villa-setback-and-site-works.webp", alt: "Unpaved setback between villa side elevations during site works" },
  { src: "/images/projects/pkg-56d/tiled-balcony-and-metal-rail.webp", alt: "Narrow tiled balcony with a dark metal railing and finished wall trim" },
  { src: "/images/projects/pkg-56d/corner-room-glazed-openings.webp", alt: "Unfurnished corner room with a gray floor and glazed doors on two walls" },
  { src: "/images/projects/pkg-56d/villa-room-with-balcony-door.webp", alt: "White-walled villa room with sunlight across the floor from a sliding balcony door" },
  { src: "/images/projects/pkg-56d/upper-floor-landing.webp", alt: "Gray-tiled upper landing with a protected door and loose electrical wires" },
  { src: "/images/projects/pkg-56d/stone-stair-and-metal-handrail.webp", alt: "Villa staircase with pale stone steps and a dark metal handrail" },
  { src: "/images/projects/pkg-56d/stair-landing-with-services.webp", alt: "Upper stair landing with an orange door and exposed ceiling wiring" },
  { src: "/images/projects/pkg-56d/protected-bathroom-fixtures.webp", alt: "Newly tiled bathroom with sanitary fixtures wrapped for protection" },
  { src: "/images/projects/pkg-56d/bathroom-with-tiled-dado.webp", alt: "Bathroom with a high window, tiled lower walls and protected sanitary fixtures" },
  { src: "/images/projects/pkg-56d/shower-pipework-and-vanity.webp", alt: "Tiled shower with protected pipe fittings beside a wall-mounted vanity" },
  { src: "/images/projects/pkg-56d/bathroom-fixtures-and-tile-installation.webp", alt: "Protected bathroom fixtures below a window and tile spacers still in place" },
  { src: "/images/projects/pkg-56d/wet-area-wall-and-drain.webp", alt: "Narrow tiled wet-area recess with a floor drain and unfinished wall connections" },
  { src: "/images/projects/pkg-56d/service-points-below-window.webp", alt: "Unfinished wall with service outlets below a small black-framed window" },
  { src: "/images/projects/pkg-56d/window-wall-service-rough-in.webp", alt: "Unfinished room with plumbing and electrical connection points around a window" },
  { src: "/images/projects/pkg-56d/tiled-recess-under-construction.webp", alt: "Tiled recess with exposed edges and unfinished fixture connections" },
];

const cairoGateCommonAreasGallery: ExecutedProject["gallery"] = [
  { src: "/images/projects/pkg-49c/sunlit-lobby-lounge.webp", alt: "Sunlit lobby with a curved sofa, potted plant and framed artwork" },
  { src: "/images/projects/pkg-49c/glazed-entry-and-access-ramp.webp", alt: "Stainless-steel ramp rails leading to a recessed glazed entrance" },
  { src: "/images/projects/pkg-49c/entrance-steps-and-landing.webp", alt: "Stone-paved exterior landing beside steps and a rendered parapet" },
  { src: "/images/projects/pkg-49c/stone-surround-lift.webp", alt: "Stainless-steel lift doors set into a gray stone surround" },
  { src: "/images/projects/pkg-49c/twin-lifts.webp", alt: "Two stainless-steel lifts opening onto a pale tiled landing" },
  { src: "/images/projects/pkg-49c/finished-corridor-with-downlights.webp", alt: "Long finished corridor with recessed downlights and pale floor tiles" },
  { src: "/images/projects/pkg-49c/corridor-wayfinding.webp", alt: "Floor and directional signage on the wall of a lit residential corridor" },
  { src: "/images/projects/pkg-49c/stairwell-with-lit-exit-sign.webp", alt: "Stone stair treads and black metal rails leading to a door with an illuminated exit sign" },
  { src: "/images/projects/pkg-49c/stair-baluster-and-stone-tread.webp", alt: "Black stair baluster fixed into a finished stone tread" },
  { src: "/images/projects/pkg-49c/stair-door-with-panic-bar.webp", alt: "Timber-finished stair door fitted with a metal panic bar" },
  { src: "/images/projects/pkg-49c/recessed-door-hinge.webp", alt: "Recessed metal hinge fitted between a timber-finished door and its frame" },
  { src: "/images/projects/pkg-49c/exit-sign-under-ceiling-access-panel.webp", alt: "Illuminated exit sign below a flush ceiling access panel" },
  { src: "/images/projects/pkg-49c/flush-wall-access-doors.webp", alt: "Flush double access doors beside a timber-finished corridor door" },
  { src: "/images/projects/pkg-49c/daylit-corridor-before-handover.webp", alt: "Unfurnished corridor with a plain gray floor and daylight from side windows" },
  { src: "/images/projects/pkg-49c/roof-service-shaft.webp", alt: "Open roof service shaft containing exposed pipework" },
  { src: "/images/projects/pkg-49c/roof-service-cabinet.webp", alt: "Red rooftop service cabinet and pipe above a white parapet" },
  { src: "/images/projects/pkg-49c/fire-riser-with-landing-valve.webp", alt: "Red fire riser and handwheel landing valve in a stairwell corner" },
  { src: "/images/projects/pkg-49c/recessed-fire-hose-cabinet.webp", alt: "Recessed metal fire hose cabinet set into a finished corridor wall" },
  { src: "/images/projects/pkg-49c/fire-cabinets-and-control-panel.webp", alt: "Fire cabinets, a wall-mounted control panel and a portable extinguisher in a service alcove" },
  { src: "/images/projects/pkg-49c/electrical-cabinet-and-suppression-cylinder.webp", alt: "Wall-mounted electrical cabinet beside a red fire-suppression cylinder" },
  { src: "/images/projects/pkg-49c/perforated-ceiling-cable-tray.webp", alt: "Perforated metal cable tray bending around the corner above a service room" },
  { src: "/images/projects/pkg-49c/electrical-conduit-and-junction-box.webp", alt: "Surface-mounted electrical conduits meeting at a small ceiling junction box" },
  { src: "/images/projects/pkg-49c/water-meter-room.webp", alt: "Water-meter room with green pipework, meter assemblies and an apartment index" },
  { src: "/images/projects/pkg-49c/water-meter-manifold-detail.webp", alt: "Close view of a water-meter manifold with shutoff valves and green pipework" },
  { src: "/images/projects/pkg-49c/green-water-risers-and-elbows.webp", alt: "Parallel green water risers turning along the ceiling above a service door" },
  { src: "/images/projects/pkg-49c/ceiling-water-pipes-and-conduit.webp", alt: "Three parallel green water pipes beside a curved conduit at ceiling level" },
];

const upTownSportsClubGallery: ExecutedProject["gallery"] = [
  { src: "/images/projects/pkg-238/three-basin-washroom-vanity.webp", alt: "Floating three-basin vanity with chrome taps and recessed ceiling lights" },
  { src: "/images/projects/pkg-238/washroom-cubicle-layout.webp", alt: "Tiled washroom partitions with two toilets visible through the openings" },
  { src: "/images/projects/pkg-238/washroom-entry-and-cubicles.webp", alt: "Tiled washroom entry with a floating vanity on the left and cubicle openings on the right" },
  { src: "/images/projects/pkg-238/tiled-washroom-entrance.webp", alt: "Wide washroom entrance with pale stone tiles and a recessed ceiling" },
  { src: "/images/projects/pkg-238/washroom-approach-corridor.webp", alt: "Pale tiled corridor leading through two framed washroom openings" },
  { src: "/images/projects/pkg-238/washroom-ceiling-recess.webp", alt: "Recessed downlights and a linear ceiling recess above the washroom" },
  { src: "/images/projects/pkg-238/chrome-vanity-tap.webp", alt: "Chrome lever tap mounted above an angular integrated basin" },
  { src: "/images/projects/pkg-238/toilet-alcove.webp", alt: "Narrow toilet alcove with a recessed downlight and a rectangular flush plate opening" },
  { src: "/images/projects/pkg-238/wall-mounted-chrome-fitting.webp", alt: "Cylindrical chrome wall fitting beside the washroom vanity" },
];

export const executedCompounds: { title: string; location?: string; packages: ExecutedProject[] }[] = [
  {
    title: "Cairo Gate",
    location: "New Zayed",
    packages: [
      {
        badge: "Architectural & MEP",
        title: "Z3 and Aspen villas",
        ref: "CG#48A + CG#45F",
        pkg: "PKG#48A+45F",
        text: "Remaining finishing and MEP works for Z3 Villas 29–34 (CG#48A) and Aspen Villas 56, 57, 58, 84, 85 and 86 (CG#45F).",
        additionalWork: "Both packages include compound fencing and additional villa items. CG#45F also includes Gate 02 hardscape and architectural and MEP works for an Elan villa.",
        image: cairoGateGallery[0].src,
        alt: cairoGateGallery[0].alt,
        gallery: cairoGateGallery,
        video: "/video/cairo-gate-loop.mp4",
      },
      {
        badge: "Architectural & MEP",
        title: "Grand Residence Building G03",
        ref: "CG#49C",
        pkg: "PKG#49C",
        text: "Remaining architectural and MEP works for Grand Residence Building G03.",
        additionalWork: "Additional architectural and MEP items for Buildings 03 and 01.",
        image: cairoGateCommonAreasGallery[0].src,
        alt: cairoGateCommonAreasGallery[0].alt,
        gallery: cairoGateCommonAreasGallery,
      },
    ],
  },
  {
    title: "Belle Vie",
    packages: [
      {
        badge: "Architectural & MEP",
        title: "Parcel 5 and Club Residence villas",
        ref: "BP#56D",
        pkg: "PKG#56D",
        text: "Remaining finishes and MEP works under Scope D for Villas V19–V24.",
        additionalWork: "Villas V25–V32, mock-up Villa V17, metal hoarding, and additional items for Villas V19–V32.",
        image: belleVieGallery[0].src,
        alt: belleVieGallery[0].alt,
        gallery: belleVieGallery,
      },
    ],
  },
  {
    title: "Up Town",
    packages: [
      {
        badge: "Design & build",
        title: "UTC Sports Club containers",
        ref: "238",
        pkg: "PKG#238",
        text: "Design and build of internal finishes and MEP works for four UTC Sports Club containers.",
        image: upTownSportsClubGallery[0].src,
        alt: upTownSportsClubGallery[0].alt,
        gallery: upTownSportsClubGallery,
      },
    ],
  },
];

export const otherExecutedWork = [
  { badge: "With Eden", title: "Celesta Hills", ref: `${celestaHillsVillaStat.value}${celestaHillsVillaStat.suffix} villas`, text: `Finishing works handed over to Emaar's clients for ${celestaHillsVillaStat.value}${celestaHillsVillaStat.suffix} villas, plus concealed A/C works for 11 villas.` },
  { badge: "With Eden", title: "Fountain Side & Village Z3", ref: "5 apartments", text: "Complete finishing works for apartments #203, #302, #503, #403 and #201." },
  { badge: "With Eden", title: "Fourteen — Building 5", ref: "Unit G-02", text: "Defects-liability-period (DLP) works in unit G-02." },
  { badge: "Main contract", title: "Z1 Gates & Fences — UTC", ref: "1,160 m fence", text: "Decorative entrance gates with a 70 m fence, a 180 m equestrian fence around the Polo Club and a 1,160 m rock & steel boundary fence." },
];

export const siteWork: Partial<Record<string, { image: string; label: string; alt: string }[]>> = {
  "PKG#49C": [
    { image: "/images/site/mep-water-manifold.jpg", label: "Water metering", alt: "Water meters and valves on green PPR pipes" },
    { image: "/images/site/site-lobby-lounge.jpg", label: "Lobby finishing", alt: "Bright lobby with a curved sofa, plant and artwork" },
    { image: "/images/site/mep-pipe-risers.jpg", label: "Plumbing risers", alt: "Green PPR pipes and conduits along the ceiling" },
    { image: "/images/site/site-corridor.jpg", label: "Corridor finishing", alt: "Long residential corridor with ceiling lights" },
    { image: "/images/site/mep-electrical-room.jpg", label: "Electrical & FM-200", alt: "Electrical panel beside a fire-suppression cylinder" },
    { image: "/images/site/mep-fire-riser.jpg", label: "Fire-fighting", alt: "Red fire riser with a landing valve" },
    { image: "/images/site/site-entrance.jpg", label: "Entrance works", alt: "Glass entrance with travertine steps and a steel ramp rail" },
  ],
  "PKG#238": [
    { image: "/images/site/site-washroom-vanity.jpg", label: "Washroom finishing", alt: "Long stone washroom vanity with three basins" },
  ],
};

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
