export type BuildMediaItem = {
  src: string;
  caption: string;
  objectPosition?: string;
  scale?: number;
};

export type Build = {
  id: string;
  slug: string;
  title: string;
  marque: string;
  tagline: string;
  makeModel: string;
  status: string;
  finish: string;
  highlights: string[];
  description: string;
  prev: string;
  next: string;
  heroImage: string;
  heroPosition?: string;
  mediaGallery: BuildMediaItem[];
  gallery: string[];
  hasVideo?: boolean;
};

/** Build archive, in the exact order shown on the reference /builds/ page. */
export const builds: Build[] = [
  {
    id: "FA001",
    slug: "fa001",
    title: "Defender 110",
    marque: "Land Rover",
    tagline:
      "Satin grey against gloss black, widened arches and a stance built to be noticed.",
    makeModel: "Land Rover Defender 110",
    status: "Vehicle Unavailable",
    finish: "Satin Grey / Gloss Black",
    highlights: [
      "Satin Grey Finish",
      "Widened Gloss Black Arches",
      "Forged Black Alloys",
      "Roof-Mounted Light Bar",
    ],
    description:
      "Taken away from utility and toward intent. Finished in *satin grey* and set against gloss black — roof, bonnet, grille, arches and mirrors — while widened arch extensions and *forged black alloys* widen the stance. Side steps, a roof-mounted light bar and *blacked-out* badging complete it.",
    prev: "fa010",
    next: "fa002",
    hasVideo: true,
    heroImage: "/images/builds/fa001-2.jpg",
    heroPosition: "55% 52%",
    mediaGallery: [
      {
        src: "/images/builds/fa001-2.jpg",
        caption: "Defender 110 — Satin grey bodywork, gloss black upper & illuminated tail lights",
        objectPosition: "50% 50%",
      },
      {
        src: "/images/builds/fa001-2.jpg",
        caption: "Defender 110 — Forged gloss black alloys & widened arch extension study",
        objectPosition: "62% 72%",
        scale: 1.38,
      },
      {
        src: "/images/builds/fa001-2.jpg",
        caption: "Defender 110 — Gloss black roof line & blacked-out trim detail",
        objectPosition: "74% 30%",
        scale: 1.32,
      },
    ],
    gallery: [
      "Defender 110 — front quarter, satin grey against gloss black",
      "Defender 110 — workshop floor, three quarter view",
      "Defender 110 — rear, illuminated tail lights",
      "Defender 110 — exterior, modern building behind",
      "Defender 110 — running boards and wheel, wet ground",
      "Defender 110 — detail, front arch and alloy",
    ],
  },
  {
    id: "FA002",
    slug: "fa002",
    title: "911 Carrera",
    marque: "Porsche",
    tagline:
      "Satin black from crest to calliper, with every brightwork detail taken out of the picture.",
    makeModel: "Porsche 911 Carrera Turbo",
    status: "Vehicle Unavailable",
    finish: "Full Satin Black PPF",
    highlights: [
      "Full Satin Black Wrap & PPF",
      "De-chromed Crest & Script",
      "Matching Forged Black Wheels",
      "Black Calipers & Drilled Discs",
    ],
    description:
      "Reduced to a single tone. *Satin black* runs across every panel, with the crest, script and window surrounds taken down with it, so the shape does the talking. *Forged wheels* in matching black sit over black calipers and *drilled discs*, while a full protective film keeps the finish sharp through British weather.",
    prev: "fa001",
    next: "fa005",
    heroImage: "/images/builds/fa002-2.jpg",
    heroPosition: "48% 54%",
    mediaGallery: [
      {
        src: "/images/builds/fa002-2.jpg",
        caption: "911 Carrera — Forged satin black wheel, black caliper & cross-drilled rotor",
        objectPosition: "50% 50%",
      },
      {
        src: "/images/builds/fa002-2.jpg",
        caption: "911 Carrera — Satin black protective film & carbon arch vent with rain beads",
        objectPosition: "82% 38%",
        scale: 1.4,
      },
      {
        src: "/images/builds/fa002-2.jpg",
        caption: "911 Carrera — Drilled disc & matte caliper clearance study",
        objectPosition: "36% 58%",
        scale: 1.36,
      },
    ],
    gallery: [
      "911 Carrera — side mirror, rain beads",
      "911 Carrera — carbon bonnet and vents, wet surface",
      "911 Carrera — matte black on a wet road",
      "911 Carrera — wheels and drilled discs",
      "911 Carrera — rear detail",
    ],
  },
  {
    id: "FA005",
    slug: "fa005",
    title: "Defender 130",
    marque: "Land Rover",
    tagline:
      "Satin graphite over gloss black, widened at every arch and loaded for the long way round.",
    makeModel: "Land Rover Defender 130",
    status: "Vehicle Unavailable",
    finish: "Satin Graphite / Gloss Black",
    highlights: [
      "Satin Graphite Bodywork",
      "Widened Gloss Black Arches",
      "Deep Black Mesh Alloys",
      "Expedition Roof Box & Spot Lamps",
    ],
    description:
      "Built wide, then built to travel. *Satin graphite* runs the length of the body, broken only by *gloss black arches*, grille and glass surrounds, while widened extensions push the stance out over *deep black mesh alloys*. Roof-line spot lamps, an expedition box and full-length side steps make the intent clear.",
    prev: "fa002",
    next: "fa006",
    hasVideo: true,
    heroImage: "/images/builds/fa005-1.jpg",
    heroPosition: "50% 52%",
    mediaGallery: [
      {
        src: "/images/builds/fa005-1.jpg",
        caption: "Defender 130 — Satin graphite stance outside stone garage courtyard",
        objectPosition: "50% 50%",
      },
      {
        src: "/images/builds/fa005-2.jpg",
        caption: "Defender 130 — Deep black mesh alloy, widened gloss arch & running board",
        objectPosition: "50% 55%",
      },
      {
        src: "/images/builds/fa005-1.jpg",
        caption: "Defender 130 — Expedition roof box & integrated roof-line spot lamps",
        objectPosition: "42% 24%",
        scale: 1.45,
      },
      {
        src: "/images/builds/fa005-2.jpg",
        caption: "Defender 130 — Lower sill & tread detail in overcast light",
        objectPosition: "35% 70%",
        scale: 1.25,
      },
    ],
    gallery: [
      "Defender 130 — rooftop, brick building behind",
      "Defender 130 — wheel and tyre detail",
      "Defender 130 — running boards, low angle",
      "Defender 130 — roof box, brick elevation",
      "Defender 130 — roof lights and skis",
      "Defender 130 — rear three quarter",
    ],
  },
  {
    id: "FA006",
    slug: "fa006",
    title: "Urus",
    marque: "Lamborghini",
    tagline:
      "Gloss yellow against forged carbon, with nothing about it asking to be overlooked.",
    makeModel: "Lamborghini Urus",
    status: "Vehicle Unavailable",
    finish: "Gloss Yellow / Forged Carbon",
    highlights: [
      "Gloss Yellow Finish",
      "Marbled Forged Carbon Bonnet & Splitter",
      "Forged Carbon Sills, Wing & Mirrors",
      "Carbon Diffuser & Quad Exhausts",
    ],
    description:
      "Loud by design, and detailed enough to earn it. *Gloss yellow* carries the body while *forged carbon* takes every hard edge — bonnet, mirrors, splitter, sills, boot lip and rear wing — its marbled weave catching light the way a flat weave never does. A *carbon diffuser* frames the quad exhausts below.",
    prev: "fa005",
    next: "fa007",
    heroImage: "/images/builds/fa006-2.jpg",
    heroPosition: "54% 55%",
    mediaGallery: [
      {
        src: "/images/builds/fa006-2.jpg",
        caption: "Urus — Marbled forged carbon rear diffuser, quad exhausts & gloss yellow quarter",
        objectPosition: "50% 55%",
      },
      {
        src: "/images/builds/fa006-2.jpg",
        caption: "Urus — Forged carbon roof & decklid spoilers in dark studio bay",
        objectPosition: "56% 18%",
        scale: 1.42,
      },
      {
        src: "/images/builds/fa006-2.jpg",
        caption: "Urus — Quad exhaust integration & marbled carbon diffuser weave",
        objectPosition: "68% 76%",
        scale: 1.4,
      },
    ],
    gallery: [
      "Urus — forged carbon mirror cap",
      "Urus — rear diffuser, workshop floor",
      "Urus — rear spoiler detail",
      "Urus — full view, patterned workshop floor",
      "Urus — forged carbon bonnet and front fascia",
      "Urus — front bumper and grille",
      "Urus — rear, viewed from above",
    ],
  },
  {
    id: "FA007",
    slug: "fa007",
    title: "M3 Touring",
    marque: "BMW",
    tagline:
      "Grey held to a mirror gloss, carbon at every edge, and yellow light in the eyes.",
    makeModel: "BMW M3 Touring",
    status: "Vehicle Unavailable",
    finish: "Mirror Gloss Grey / Clear PPF",
    highlights: [
      "Full Clear Protective Film",
      "Gloss Black Kidneys, Mirrors & Badges",
      "Carbon Splitter, Winglets & Sills",
      "Yellow Motorsport DRLs",
    ],
    description:
      "Protected without being changed. The *original coat* stays exactly as it left the line, sealed beneath *clear film* that deepens the gloss and takes the road instead of the paint. *Gloss black* holds the kidneys, mirrors and badging, while carbon takes the splitter, winglets and sills and the lights *burn yellow* against it.",
    prev: "fa006",
    next: "fa008",
    heroImage: "/images/builds/fa007-1.jpg",
    heroPosition: "50% 54%",
    mediaGallery: [
      {
        src: "/images/builds/fa007-1.jpg",
        caption: "M3 Touring — Mirror gloss grey sealed under clear PPF, yellow DRLs on forest road",
        objectPosition: "50% 54%",
      },
      {
        src: "/images/builds/fa007-2.jpg",
        caption: "M3 Touring — Detailing studio overhead LED panels over gloss grey & carbon weave",
        objectPosition: "50% 50%",
      },
      {
        src: "/images/builds/fa007-1.jpg",
        caption: "M3 Touring — Gloss black kidney grille, carbon splitter & yellow DRL close-up",
        objectPosition: "36% 58%",
        scale: 1.38,
      },
      {
        src: "/images/builds/fa007-2.jpg",
        caption: "M3 Touring — Carbon aero winglets & side gill reflection study",
        objectPosition: "62% 58%",
        scale: 1.3,
      },
    ],
    gallery: [
      "M3 Touring — elevated on a lift",
      "M3 Touring — carbon side vent and badge",
      "M3 Touring — workshop, overhead light panels",
      "M3 Touring — on lifts, detailing bay",
      "M3 Touring — body panel and A-pillar",
      "M3 Touring — open bonnet, engine bay",
    ],
  },
  {
    id: "FA008",
    slug: "fa008",
    title: "G63",
    marque: "Mercedes-Benz",
    tagline:
      "Satin green over tan leather, with bronze standing in wherever chrome used to be.",
    makeModel: "Mercedes G63",
    status: "Vehicle Unavailable",
    finish: "Deep Satin Green / Bronze",
    highlights: [
      "Flat Deep Satin Green",
      "Bronze Badges, Blades & Calipers",
      "Matte Black Wheels",
      "Tan Quilted Leather Cabin",
    ],
    description:
      "Colour where there is usually none. *Deep satin green* covers the body, flat and without shine, while *bronze* replaces every piece of chrome — the badging, the bumper blades, the calipers behind *black wheels*. Inside, tan quilted leather runs the length of the cabin, warm against *everything* cold outside it.",
    prev: "fa007",
    next: "fa009",
    heroImage: "/images/builds/fa008-1.jpg",
    heroPosition: "50% 52%",
    mediaGallery: [
      {
        src: "/images/builds/fa008-1.jpg",
        caption: "G63 — Deep satin green climbing gravel crest with bronze bumper blades",
        objectPosition: "50% 52%",
      },
      {
        src: "/images/builds/fa008-2.jpg",
        caption: "G63 — Open cabin door revealing quilted tan leather & carbon interior trim",
        objectPosition: "50% 50%",
      },
      {
        src: "/images/builds/fa008-1.jpg",
        caption: "G63 — Bronze grille crest & matte black wheel with bronze caliper",
        objectPosition: "34% 58%",
        scale: 1.4,
      },
      {
        src: "/images/builds/fa008-2.jpg",
        caption: "G63 — Diamond-quilted tan leather upholstery & satin green door sill",
        objectPosition: "58% 60%",
        scale: 1.28,
      },
    ],
    gallery: [
      "G63 — interior, brown leather and carbon",
      "G63 — matte paint and V8 Biturbo badge",
      "G63 — open rear door, quilted tan leather",
      "G63 — exterior, concrete lot near trees",
      "G63 — open door, tan cabin and sunroof",
      "G63 — rear three quarter, grey building",
    ],
  },
  {
    id: "FA009",
    slug: "fa009",
    title: "Defender 90",
    marque: "Land Rover",
    tagline:
      "Military green against gloss black, short in the wheelbase and heavy in the stance.",
    makeModel: "Land Rover Defender 90",
    status: "Vehicle Unavailable",
    finish: "Satin Military Green / Gloss Black",
    highlights: [
      "Satin Military Green Lower Body",
      "Hard-Split Gloss Black Upper",
      "Black Wheels & Arch Trims",
      "Brushed Steel Side Steps",
    ],
    description:
      "Utility colours, treated as a design decision. *Satin military green* covers the body while *gloss black* takes the roof, bonnet, pillars and tailgate — a hard split rather than a blend, so the shape reads in two clear halves. *Black wheels* sit beneath black arch trims, and *brushed steel steps* are the only brightwork left.",
    prev: "fa008",
    next: "fa010",
    heroImage: "/images/builds/fa009-1.jpg",
    heroPosition: "50% 54%",
    mediaGallery: [
      {
        src: "/images/builds/fa009-1.jpg",
        caption: "Defender 90 — Two-tone satin military green & gloss black in woodland clearing",
        objectPosition: "50% 54%",
      },
      {
        src: "/images/builds/fa009-2.jpg",
        caption: "Defender 90 — Roadside brick elevation with headlights illuminated",
        objectPosition: "50% 52%",
      },
      {
        src: "/images/builds/fa009-1.jpg",
        caption: "Defender 90 — Brushed steel side step, black wheel & matte green flank",
        objectPosition: "58% 66%",
        scale: 1.4,
      },
      {
        src: "/images/builds/fa009-2.jpg",
        caption: "Defender 90 — Gloss black bonnet split against satin green fender",
        objectPosition: "44% 48%",
        scale: 1.32,
      },
    ],
    gallery: [
      "Defender 90 — door handle detail",
      "Defender 90 — workshop, matte green",
      "Defender 90 — street, brick wall behind",
      "Defender 90 — bonnet with gloss black",
      "Defender 90 — roadside, overcast",
      "Defender 90 — headlights on",
    ],
  },
  {
    id: "FA010",
    slug: "fa010",
    title: "RS3",
    marque: "Audi",
    tagline:
      "Satin PPF from bumper to hatch, a Maxton kit at every edge, and red calipers behind the spokes.",
    makeModel: "Audi RS3",
    status: "Vehicle Unavailable",
    finish: "Full Satin Matte Black PPF",
    highlights: [
      "Full Satin PPF Protection",
      "Maxton Splitter & Side Skirt Kit",
      "Silver Multi-Spoke Wheels",
      "Red Brake Calipers",
    ],
    description:
      "Low, sharp and quietly aggressive. *Satin film* covers every panel, taking the factory gloss down to a deep, even sheen while protecting the paint beneath it through British weather. The *Maxton kit* sharpens the edges, with a front splitter and side skirt extensions that pull the stance closer to the ground. Silver multi-spoke wheels frame *red calipers*, the one flash of colour against the dark.",
    prev: "fa009",
    next: "fa001",
    heroImage: "/images/builds/fa010-1.jpg",
    heroPosition: "50% 54%",
    mediaGallery: [
      {
        src: "/images/builds/fa010-1.jpg",
        caption: "RS3 — Full satin matte black PPF & Maxton aero kit on overcast asphalt lot",
        objectPosition: "50% 54%",
      },
      {
        src: "/images/builds/fa010-2.jpg",
        caption: "RS3 — Silver multi-spoke wheels, red calipers & glowing tail lights",
        objectPosition: "50% 55%",
      },
      {
        src: "/images/builds/fa010-1.jpg",
        caption: "RS3 — Honeycomb front grille & Maxton front splitter detail",
        objectPosition: "28% 60%",
        scale: 1.4,
      },
      {
        src: "/images/builds/fa010-2.jpg",
        caption: "RS3 — Red brake caliper framed behind silver multi-spoke spokes",
        objectPosition: "55% 65%",
        scale: 1.38,
      },
    ],
    gallery: [
      "RS3 — driving, open road and field",
      "RS3 — Riviera wheels and red calipers",
      "RS3 — honeycomb grille and badge",
      "RS3 — caliper behind multi-spoke wheel",
      "RS3 — parked between concrete barriers",
      "RS3 — rear, glowing tail lights",
      "RS3 — open door, wheel arch",
    ],
  },
];

export const services = [
  {
    title: "Bodystyling",
    body: "From aero styling to carbon details and exterior refinement, bodywork is designed to change the vehicle’s presence without compromising its original character.",
    image: "Bodystyling — carbon splitter and front arch",
  },
  {
    title: "Interior",
    body: "Material, stitching, trim and finish are selected to create an interior that feels personal, tactile and composed. We turn the cabin into a space of identity, comfort and control.",
    image: "Interior — hand stitching red thread",
  },
  {
    title: "Wheels",
    body: "Bespoke wheel upgrades designed to enhance stance, proportion and road presence, with fitments selected to complement the vehicle’s character and performance.",
    image: "Wheels — forged alloy and tyre",
  },
  {
    title: "Lighting",
    body: "Lighting gives a vehicle its expression. From subtle tinting to signature illumination and refined visual details, we use light to sharpen character, presence and atmosphere.",
    image: "Lighting — tail light signature",
  },
  {
    title: "Exhaust",
    body: "Exhaust upgrades are chosen for tone, response and presence. Not noise for the sake of noise, but a sound profile that gives the vehicle more character and depth.",
    image: "Exhaust — quad tail pipes",
  },
  {
    title: "Protection",
    body: "Paint protective film solutions that preserve the finish of the vehicle while allowing for satin finishes, coloured films and full visual transformation.",
    image: "Protection — film being applied to a panel",
  },
];

export const approach = [
  {
    step: "01",
    total: "03",
    title: "Identity",
    body: "Every build begins with the person behind the wheel, shaped around their individual taste, lifestyle, presence and personal sense of identity on the road.",
  },
  {
    step: "02",
    total: "03",
    title: "Insight",
    body: "Exterior, interior and performance are brought together through a considered, detail-led approach, creating one complete and fully resolved vision.",
  },
  {
    step: "03",
    total: "03",
    title: "Cohesion",
    body: "Every modification is chosen with precision, ensuring each detail adds purpose, balance and distinction to the final bespoke automotive build.",
  },
];

export const brands = [
  "Aston Martin",
  "Audi",
  "Bentley",
  "Jaguar",
  "Lamborghini",
  "Land Rover",
  "Lotus",
  "Lucid",
  "Maserati",
  "McLaren",
  "Mercedes",
  "Polestar",
  "Porsche",
  "Rolls Royce",
];

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Brands", href: "/builds/" },
  { label: "Contact", href: "/contact/" },
];

/**
 * Prepared business contact configuration.
 * Replace the pending fields with confirmed business details when ready.
 */
export const businessDetails = {
  brandName: "Garage 1992",
  founderName: "Khader Maideen M",
  establishedYear: 1992,
  tagline: "Trusted Through Generations. Driven by Experience. Established Since 1992.",
  contactPerson: {
    label: "Founder & Principal Contact",
    value: "Khader Maideen M",
    note: "Direct personal attention for every enquiry",
  },
  phone: {
    label: "Business Phone Number",
    value: "9884600304",
    href: "tel:9884600304",
    note: "Direct telephone enquiry",
  },
  whatsapp: {
    label: "WhatsApp Number",
    value: "To be added upon confirmation",
    href: "",
    note: "Direct enquiry messaging",
  },
  email: {
    label: "Business Email",
    value: "garage1992official@gmail.com",
    href: "mailto:garage1992official@gmail.com",
    note: "Written vehicle enquiries",
  },
  address: {
    label: "Business Address",
    value: "Showroom address to be confirmed",
    note: "Full street address will appear here",
  },
  maps: {
    label: "Google Maps Location",
    value: "Map coordinates to be connected once address is confirmed",
    embedUrl: "",
  },
  hours: {
    label: "Operating Hours",
    value: "Operating hours to be confirmed",
    note: "Weekday & weekend showroom schedule",
  },
  social: [
    { label: "Instagram", value: "Profile link to be connected", href: "" },
    { label: "Facebook", value: "Profile link to be connected", href: "" },
    { label: "LinkedIn", value: "Profile link to be connected", href: "" },
  ],
};

export const homeContent = {
  hero: {
    supportingHeadline: "Trusted Through Generations. Established Since 1992.",
    headline: "Your Next Car. Backed by Three Decades of Experience.",
    description:
      "Finding the right pre-owned car should be an experience built on confidence. With over three decades of automotive industry experience, we bring knowledge, dedication and a customer-focused approach to every interaction.",
    primaryCta: { label: "Get in Touch", href: "/contact/" },
    secondaryCta: { label: "Discover Our Journey", href: "/experience/" },
    visual: {
      src: "/images/builds/fa007-2.jpg",
      alt: "Pre-owned automobile bay illuminated beneath architectural linear studio lighting",
    },
  },
  legacy: {
    eyebrow: "Our Legacy",
    heading: "Three Decades. One Passion for Automobiles.",
    paragraphs: [
      "Since 1992, our journey has been connected to an ever-evolving automotive industry. Through changing generations of vehicles, evolving customer expectations and advancements in automotive engineering, our experience has continued to grow.",
      "Today, we carry forward that journey with an established understanding of automobiles and the importance of customer confidence.",
    ],
    highlights: [
      {
        label: "Established",
        value: "Established Since 1992.",
      },
      {
        label: "Experience",
        value: "30+ Years of Experience.",
      },
      {
        label: "Philosophy",
        value: "Customer-Focused Approach.",
      },
    ],
  },
  whatWeDo: {
    eyebrow: "What We Do",
    heading: "Discover the World of Pre-Owned Automobiles.",
    description:
      "We specialise in the pre-owned automobile space, bringing together an appreciation for quality vehicles and an understanding of the diverse needs of car buyers.",
    categories: [
      {
        index: "01",
        title: "Pre-Owned Cars",
        description:
          "Explore automobiles suited to different preferences, requirements and everyday driving needs.",
        image: "/images/builds/fa010-1.jpg",
        alt: "Contemporary metallic compact hatchback presented inside a quiet studio setting",
      },
      {
        index: "02",
        title: "Premium Automobiles",
        description:
          "Discover vehicles that combine refined design, comfort, engineering and performance.",
        image: "/images/builds/fa007-1.jpg",
        alt: "Executive touring estate styled cleanly in a dark architectural gallery",
      },
      {
        index: "03",
        title: "Luxury Vehicles",
        description:
          "An appreciation for sophisticated automobiles, distinguished by their engineering, craftsmanship and driving experience.",
        image: "/images/builds/fa008-1.jpg",
        alt: "Obsidian flagship luxury utility vehicle displayed under moody studio lighting",
      },
      {
        index: "04",
        title: "SUVs and Family Cars",
        description:
          "Versatile vehicles designed around practicality, comfort, space and everyday usability.",
        image: "/images/builds/fa005-1.jpg",
        alt: "Full-size family SUV presented with clean lighting and natural studio reflections",
      },
    ],
  },
  whyChooseUs: {
    eyebrow: "Why Choose Us",
    heading: "Experience That Inspires Confidence.",
    intro:
      "Choosing a pre-owned automobile is an important decision. We believe that experience, professional guidance and customer confidence should be central to that journey.",
    pillars: [
      {
        step: "01",
        title: "Established Experience",
        body: "An automotive journey that began in 1992, representing more than three decades of industry experience.",
      },
      {
        step: "02",
        title: "Customer-Centred Approach",
        body: "We value professional interactions and believe every customer deserves attention and a respectful buying experience.",
      },
      {
        step: "03",
        title: "Automotive Knowledge",
        body: "An established understanding of the diverse automobile landscape and changing customer preferences.",
      },
      {
        step: "04",
        title: "A Legacy Built Over Time",
        body: "Continuing a journey shaped by experience, dedication and long-standing involvement in the automotive industry.",
      },
    ],
  },
  exploreBrands: {
    eyebrow: "Automobile Portfolio",
    heading: "Explore the Brands We Work With.",
    description:
      "Discover the automobile manufacturers represented across our automotive portfolio, from Indian vehicles to premium and luxury automobiles.",
    ctaLabel: "Explore Our Brands",
    ctaHref: "/builds/",
    visual: {
      src: "/images/builds/fa006-2.jpg",
      alt: "Subtle low-key silhouette of modern performance coachwork in dark studio light",
    },
  },
  journey: {
    eyebrow: "Our Journey",
    heading: "Established in 1992. Driven by Experience.",
    visual: {
      src: "/images/builds/fa002-2.jpg",
      alt: "Architectural automotive wheel and bodywork detail evoking precision engineering since 1992",
    },
    milestones: [
      {
        era: "1992",
        title: "The Beginning",
        description: "The beginning of an automotive journey.",
      },
      {
        era: "2000s",
        title: "An Evolving Industry",
        description:
          "The automotive landscape continued to change, bringing new vehicles, technologies and customer preferences.",
      },
      {
        era: "2010s",
        title: "A Changing Automotive Era",
        description:
          "Automotive design, engineering and vehicle categories continued to evolve.",
      },
      {
        era: "2020s",
        title: "Modern Automobiles",
        description:
          "A new era of automotive innovation and changing mobility preferences.",
      },
      {
        era: "Today",
        title: "Continuing the Journey",
        description: "Building on more than three decades of experience.",
      },
    ],
  },
  customerTrust: {
    eyebrow: "Customer Trust",
    heading: "More Than a Transaction. A Relationship Built on Trust.",
    paragraphs: [
      "We understand that purchasing a pre-owned automobile is about more than finding a vehicle. It is about making a decision with confidence.",
      "Our approach reflects the importance of experience, professional interaction and lasting customer relationships.",
    ],
    visual: {
      src: "/images/builds/fa009-1.jpg",
      alt: "Calm architectural automotive bay setting representing steady client confidence",
    },
  },
  finalCta: {
    eyebrow: "Start a Conversation",
    heading: "Let's Begin Your Next Automotive Journey.",
    description:
      "Looking for a pre-owned automobile? Get in touch and connect with an established automotive business backed by over three decades of experience.",
    ctaLabel: "Contact Us",
    ctaHref: "/contact/",
  },
};

export const aboutContent = {
  eyebrow: "About Us · Established 1992",
  heading: "An Automotive Journey That Began in 1992.",
  intro:
    "Three decades of experience have shaped our understanding of automobiles, customer expectations and the evolving automotive industry.",
  founder: {
    eyebrow: "Founder & Sole Proprietor · Since 1992",
    name: "Khader Maideen M",
    headline: "One Man. Three Decades. Built on Utmost Trust.",
    paragraphs: [
      "Since 1992, Garage 1992 has been built, guided and personally stewarded by one man — Khader Maideen M. What began as a singular commitment to honest automotive dealings has grown across more than three decades on the strength of personal accountability, word-of-mouth reputation and unwavering client trust.",
      "Operating as a focused, founder-led enterprise means every customer deals directly with the person whose name and thirty-year standard stand behind the business. Every conversation is unhurried, transparent and grounded in genuine care — ensuring that buying a pre-owned automobile feels calm, straightforward and worthy of complete confidence.",
    ],
  },
  heroVisual: {
    src: "/images/builds/fa008-2.jpg",
    alt: "Pre-owned luxury utility silhouette inside an architectural studio gallery",
  },
  sections: [
    {
      index: "01",
      title: "Our Story",
      paragraphs: [
        "Since 1992, our journey has been driven by an enduring connection to automobiles.",
        "The industry has changed remarkably over the years. From traditional Indian vehicles to modern premium automobiles, every generation has brought new developments and opportunities.",
        "Through this evolving landscape, we have continued building our experience and understanding of the pre-owned automobile business.",
      ],
    },
    {
      index: "02",
      title: "Our Philosophy",
      paragraphs: [
        "We believe that experience, customer confidence and professional conduct form the foundation of a lasting automotive business.",
      ],
    },
    {
      index: "03",
      title: "Our Vision",
      paragraphs: [
        "To continue building a respected presence in the pre-owned automobile industry through experience, professionalism and meaningful customer relationships.",
      ],
    },
    {
      index: "04",
      title: "Our Mission",
      paragraphs: [
        "To provide customers with a professional and approachable experience when exploring pre-owned automobiles.",
      ],
    },
  ],
};

export const whatWeDoPageContent = {
  eyebrow: "What We Do · Pre-Owned Automobiles",
  heading: "Discover the World of Pre-Owned Automobiles.",
  intro:
    "We focus on connecting drivers with quality pre-owned vehicles across everyday passenger cars, executive models, luxury automobiles, and family SUVs.",
  pillars: [
    {
      index: "01",
      title: "Pre-Owned Automobile Sales",
      body: "Explore a diverse world of pre-owned automobiles across different vehicle categories and customer requirements.",
    },
    {
      index: "02",
      title: "Premium and Luxury Automobiles",
      body: "An appreciation for premium and luxury vehicles, combining automotive design, engineering and refined driving experiences.",
    },
    {
      index: "03",
      title: "Customer Assistance",
      body: "Professional assistance and customer-focused interactions throughout the vehicle enquiry and buying journey.",
    },
  ],
};

export const contactPageContent = {
  eyebrow: "Contact · Garage 1992",
  heading: "Get in Touch With Us.",
  description:
    "Have a question or looking for your next pre-owned automobile? We would be happy to hear from you.",
  visual: {
    src: "/images/builds/fa001-2.jpg",
    alt: "Automotive presentation bay prepared for scheduled customer consultations",
  },
  process: [
    {
      step: "01",
      title: "Share Your Enquiry",
      body: "Let us know the vehicle category or model you are considering along with your preferred contact details.",
    },
    {
      step: "02",
      title: "Direct Consultation",
      body: "Our team reviews your requirements and engages directly with clarity, attentiveness and three decades of category familiarity.",
    },
    {
      step: "03",
      title: "A Calm Buying Experience",
      body: "Whether exploring everyday passenger cars, SUVs or luxury vehicles, our focus remains on confident, unhurried conversations.",
    },
  ],
};

export function getBuild(slug: string) {
  return builds.find((b) => b.slug === slug);
}

export type ManufacturerBrand = {
  id: string;
  slug: string;
  name: string;
  category: "Indian Automobile Manufacturer" | "Premium & Luxury Manufacturer";
  tagline: string;
  logo: string;
  accent: string;
};

export const buildsPageCopy = {
  experienceStatement: "Three Decades of Automotive Experience. Established Since 1992.",
  mainHeading: "An Extensive Automotive Portfolio.",
  supportingDescription:
    "From India's leading automobile manufacturers to internationally recognised premium and luxury brands, our automotive experience spans a diverse world of vehicles, engineering, and design.",
  sectionHeading: "Automotive Brands.",
  supportingStatement:
    "Showcasing our coverage across Indian, premium, luxury, and international automobile manufacturers.",
};

/** All 22 automotive manufacturers featured on /builds/ — Premium & Luxury first, then Indian manufacturers. */
export const manufacturerBrands: ManufacturerBrand[] = [
  // Premium and Luxury Automobile Manufacturers (10)
  {
    id: "01",
    slug: "rolls-royce",
    name: "Rolls-Royce",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Bespoke coachbuilding, effortless V12 poise, and hand-finished British automotive luxury at the highest pinnacle.",
    logo: "/images/brands/rolls-royce.svg",
    accent: "rgba(197, 160, 100, 0.22)",
  },
  {
    id: "02",
    slug: "porsche",
    name: "Porsche",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Timeless sports-car silhouette, motorsport precision, and enduring mechanical purity.",
    logo: "/images/brands/porsche.svg",
    accent: "rgba(177, 43, 40, 0.24)",
  },
  {
    id: "03",
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Flagship luxury saloons, G-Class icons, and AMG performance engineering defined by material poise.",
    logo: "/images/brands/mercedes-benz.svg",
    accent: "rgba(215, 217, 210, 0.18)",
  },
  {
    id: "04",
    slug: "bmw",
    name: "BMW",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Driver-focused chassis balance, M performance touring estates, and precision Bavarian proportions.",
    logo: "/images/brands/bmw.svg",
    accent: "rgba(0, 102, 177, 0.24)",
  },
  {
    id: "05",
    slug: "audi",
    name: "Audi",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Minimalist surface tension, quattro poise, and sharp RS performance aesthetics.",
    logo: "/images/brands/audi.svg",
    accent: "rgba(187, 10, 48, 0.24)",
  },
  {
    id: "06",
    slug: "lexus",
    name: "Lexus",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Takumi craftsmanship, hushed cabin refinement, and sculpted spindle-era Japanese luxury.",
    logo: "/images/brands/lexus.svg",
    accent: "rgba(197, 160, 100, 0.2)",
  },
  {
    id: "07",
    slug: "volvo",
    name: "Volvo",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Scandinavian restraint, architectural interiors, and safety-led modern touring design.",
    logo: "/images/brands/volvo.svg",
    accent: "rgba(65, 110, 165, 0.22)",
  },
  {
    id: "08",
    slug: "jaguar",
    name: "Jaguar",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "British sporting grace, flowing silhouettes, and unmistakable grand-touring presence.",
    logo: "/images/brands/jaguar.svg",
    accent: "rgba(56, 138, 102, 0.22)",
  },
  {
    id: "09",
    slug: "land-rover",
    name: "Land Rover",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Defender and Range Rover architecture uniting aristocratic cabin luxury with all-terrain authority.",
    logo: "/images/brands/land-rover.svg",
    accent: "rgba(64, 126, 86, 0.24)",
  },
  {
    id: "10",
    slug: "mini",
    name: "MINI",
    category: "Premium & Luxury Manufacturer",
    tagline:
      "Compact British character, agile proportions, and unmistakable urban design heritage.",
    logo: "/images/brands/mini.svg",
    accent: "rgba(197, 160, 100, 0.2)",
  },

  // Indian Automobile Manufacturers (12)
  {
    id: "11",
    slug: "tata-motors",
    name: "Tata Motors",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Passenger vehicles, SUVs, and electric mobility engineered across India for strength, utility, and modern design.",
    logo: "/images/brands/tata-motors-full.svg",
    accent: "rgba(38, 102, 185, 0.24)",
  },
  {
    id: "12",
    slug: "mahindra",
    name: "Mahindra",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Rugged body-on-frame SUVs and all-terrain utility platforms shaped by decades of Indian road capability.",
    logo: "/images/brands/mahindra.svg",
    accent: "rgba(221, 5, 43, 0.24)",
  },
  {
    id: "13",
    slug: "maruti-suzuki",
    name: "Maruti Suzuki",
    category: "Indian Automobile Manufacturer",
    tagline:
      "India's cornerstone passenger car marque spanning compact hatchbacks, crossovers, and everyday urban mobility.",
    logo: "/images/brands/maruti-suzuki-full.svg",
    accent: "rgba(226, 0, 21, 0.22)",
  },
  {
    id: "14",
    slug: "hyundai",
    name: "Hyundai",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Progressive styling, refined cabin packaging, and contemporary powertrains tailored for Indian and global roads.",
    logo: "/images/brands/hyundai.svg",
    accent: "rgba(42, 92, 168, 0.24)",
  },
  {
    id: "15",
    slug: "kia",
    name: "Kia",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Sharp exterior surfacing, bold lighting signatures, and technology-led SUVs built with clean visual identity.",
    logo: "/images/brands/kia.svg",
    accent: "rgba(197, 160, 100, 0.18)",
  },
  {
    id: "16",
    slug: "toyota",
    name: "Toyota",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Enduring mechanical reliability, hybrid efficiency, and full-size utility icons proven across every terrain.",
    logo: "/images/brands/toyota.svg",
    accent: "rgba(235, 10, 30, 0.22)",
  },
  {
    id: "17",
    slug: "honda",
    name: "Honda",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Precision engineering, balanced chassis dynamics, and refined sedans and crossovers built around the driver.",
    logo: "/images/brands/honda.svg",
    accent: "rgba(228, 5, 33, 0.22)",
  },
  {
    id: "18",
    slug: "mg-motor",
    name: "MG Motor",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Connected SUVs and electric silhouettes blending British heritage badges with modern digital cabins.",
    logo: "/images/brands/mg-motor.svg",
    accent: "rgba(204, 40, 48, 0.24)",
  },
  {
    id: "19",
    slug: "renault",
    name: "Renault",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Distinctive European proportions and practical crossovers engineered for everyday adaptability.",
    logo: "/images/brands/renault.svg",
    accent: "rgba(214, 174, 62, 0.22)",
  },
  {
    id: "20",
    slug: "nissan",
    name: "Nissan",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Japanese engineering discipline spanning agile urban crossovers and heritage performance lineage.",
    logo: "/images/brands/nissan.svg",
    accent: "rgba(195, 0, 47, 0.22)",
  },
  {
    id: "21",
    slug: "force-motors",
    name: "Force Motors",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Purpose-built Indian utility vehicles and multi-axle platforms known for mechanical toughness and endurance.",
    logo: "/images/brands/force-motors.svg",
    accent: "rgba(44, 126, 209, 0.24)",
  },
  {
    id: "22",
    slug: "ashok-leyland",
    name: "Ashok Leyland",
    category: "Indian Automobile Manufacturer",
    tagline:
      "Heavy-duty commercial engineering and fleet mobility foundational to India's transport infrastructure.",
    logo: "/images/brands/ashok-leyland.svg",
    accent: "rgba(38, 124, 198, 0.24)",
  },
];
