export interface SiteInfo {
  readonly name: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly emailHref: string;
  readonly inquiryHref: string;
  readonly addressLine1: string;
  readonly addressLine2: string;
  readonly hoursWeekday: string;
  readonly hoursSaturday: string;
  readonly region: string;
  readonly badge: string;
  readonly tagline: string;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavLinkItem[];
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLinkItem[];
}

export const siteInfo: SiteInfo = {
  name: "Incan Project Group",
  phone: "(626) 240-0699",
  phoneHref: "tel:+16262400699",
  email: "incan@incanprojectgroup.com",
  emailHref: "mailto:incan@incanprojectgroup.com",
  inquiryHref: "mailto:incan@incanprojectgroup.com?subject=Project%20Inquiry",
  addressLine1: "790 E Colorado Blvd",
  addressLine2: "Pasadena, CA 91101",
  hoursWeekday: "Mon–Fri 9am–6pm",
  hoursSaturday: "Sat 9am–2pm",
  region: "Serving Los Angeles & Orange County",
  badge: "Certified Minority Business Enterprise",
  tagline: "Designed with Intelligence. Built to Endure.",
};

export const navItems: readonly NavItem[] = [
  {
    label: "About",
    href: "#about",
    children: [
      { label: "Our Company", href: "#about" },
      { label: "Qualifications & Credentials", href: "#licenses" },
    ],
  },
  {
    label: "Capabilities",
    href: "#capabilities",
    children: [
      { label: "Preconstruction", href: "#capabilities" },
      { label: "General Contracting", href: "#capabilities" },
      { label: "Renovation & Modernization", href: "#capabilities" },
      { label: "Design-Build", href: "#capabilities" },
      {
        label: "Interior Construction & Tenant Improvements",
        href: "#capabilities",
      },
      { label: "Adaptive Reuse", href: "#capabilities" },
    ],
  },
  {
    label: "Markets",
    href: "#markets",
    children: [
      { label: "Multifamily", href: "#markets" },
      { label: "Hospitality", href: "#markets" },
      { label: "Commercial", href: "#markets" },
      { label: "Education & Institutional", href: "#markets" },
      { label: "Industrial & Mixed-Use", href: "#markets" },
      { label: "Residential Development", href: "#markets" },
    ],
  },
  {
    label: "Our Approach",
    href: "#process",
  },
  {
    label: "Our Work",
    href: "#projects",
  },
];

export const footerColumns: readonly FooterColumn[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Preconstruction", href: "#capabilities" },
      { label: "General Contracting", href: "#capabilities" },
      { label: "Renovation & Modernization", href: "#capabilities" },
      { label: "Design-Build", href: "#capabilities" },
      { label: "Interiors & Tenant Improvements", href: "#capabilities" },
      { label: "Adaptive Reuse", href: "#capabilities" },
    ],
  },
  {
    title: "Markets",
    links: [
      { label: "Multifamily", href: "#markets" },
      { label: "Hospitality", href: "#markets" },
      { label: "Commercial", href: "#markets" },
      { label: "Education & Institutional", href: "#markets" },
      { label: "Industrial & Mixed-Use", href: "#markets" },
      { label: "Residential Development", href: "#markets" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Company", href: "#about" },
      { label: "Qualifications", href: "#licenses" },
      { label: "Our Approach", href: "#process" },
      { label: "Our Work", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export const footerDescription =
  "Construction, renovation and design-build services for commercial property owners, hotel owners, apartment owners, investors and developers across Southern California.";

export const legalLinks: readonly NavLinkItem[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
  { label: "Accessibility Statement", href: "#" },
];

export type BenefitIconName = "wallet" | "calendar-check" | "trending-up";

export interface BenefitItem {
  readonly title: string;
  readonly description: string;
  readonly icon: BenefitIconName;
}

export const benefits: readonly BenefitItem[] = [
  {
    title: "Budget Confidence",
    description:
      "Detailed estimating, transparent reporting and disciplined change management keep your investment predictable.",
    icon: "wallet",
  },
  {
    title: "Schedule Visibility",
    description:
      "Clear master schedules and regular progress updates, so you always know where your project stands.",
    icon: "calendar-check",
  },
  {
    title: "Revenue Continuity",
    description:
      "Phased construction that keeps residents, guests and tenants in place and income flowing.",
    icon: "trending-up",
  },
];

export interface AboutVisualData {
  readonly image: string;
  readonly alt: string;
  readonly badgeEyebrow: string;
  readonly badgeTitle: string;
}

export const aboutVisual: AboutVisualData = {
  image: "/images/about.jpg",
  alt: "Multi-story concrete building frame under construction with scaffolding netting and tower cranes",
  badgeEyebrow: "Southern California",
  badgeTitle: "Los Angeles & Orange County",
};

export const aboutChecklist: readonly string[] = [
  "Commercial & hospitality",
  "Multifamily & residential",
  "Occupied-building renovations",
  "Design-build delivery",
];

export type CapabilityIconName =
  | "clipboard-list"
  | "hard-hat"
  | "hammer"
  | "pencil-ruler"
  | "layout-panel-left"
  | "refresh-ccw";

export interface CapabilityItem {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
  readonly icon: CapabilityIconName;
}

export const capabilities: readonly CapabilityItem[] = [
  {
    title: "Preconstruction",
    description:
      "Budgets, schedules and constructability reviews that set the project up to succeed before work begins.",
    image: "/images/cap-preconstruction.jpg",
    alt: "Estimator marking up rolled architectural blueprints with a scale ruler on a planning table",
    icon: "clipboard-list",
  },
  {
    title: "General Contracting",
    description:
      "Full-service construction management with disciplined cost control, safety and quality oversight.",
    image: "/images/cap-general-contracting.jpg",
    alt: "Construction crew in hard hats and high-visibility vests working on concrete and steel rebar framing",
    icon: "hard-hat",
  },
  {
    title: "Renovation & Modernization",
    description:
      "Upgrades that extend building life, improve performance and raise property value — often while occupied.",
    image: "/images/cap-renovation.jpg",
    alt: "Modernized contemporary interior featuring concrete architectural walls, steel stairs and custom millwork",
    icon: "hammer",
  },
  {
    title: "Design-Build",
    description:
      "One integrated team for design and construction, with a single point of accountability.",
    image: "/images/cap-design-build.jpg",
    alt: "Architects and engineers reviewing detailed technical building drawings together at a studio table",
    icon: "pencil-ruler",
  },
  {
    title: "Interior Construction & Tenant Improvements",
    description:
      "Office, retail and hospitality interiors built to schedule so tenants can move in and start operating.",
    image: "/images/cap-interiors.jpg",
    alt: "Finished commercial office interior corridor with glass partitions, recessed lighting and lounge seating",
    icon: "layout-panel-left",
  },
  {
    title: "Adaptive Reuse",
    description:
      "Converting underused buildings into housing, hospitality and mixed-use assets with new life.",
    image: "/images/cap-adaptive-reuse.jpg",
    alt: "Historic brick industrial warehouse adaptively converted with a modern steel-and-glass upper addition",
    icon: "refresh-ccw",
  },
];

export type WhyIconName =
  | "handshake"
  | "bar-chart"
  | "building"
  | "map-pin"
  | "shield-check"
  | "languages";

export interface WhyVisualData {
  readonly image: string;
  readonly alt: string;
  readonly label: string;
  readonly quote: string;
}

export interface WhyReasonItem {
  readonly title: string;
  readonly description: string;
  readonly icon: WhyIconName;
}

export const whyVisual: WhyVisualData = {
  image: "/images/why.jpg",
  alt: "Construction project manager and site crew in hard hats reviewing building plans outdoors",
  label: "Our promise",
  quote:
    "Every project planned around your budget, your schedule and your revenue.",
};

export const whyReasons: readonly WhyReasonItem[] = [
  {
    title: "Owner-first partnership",
    description:
      "We work as an extension of your team, aligned with your business and investment goals.",
    icon: "handshake",
  },
  {
    title: "Transparent cost control",
    description:
      "Open-book estimating and clear reporting on budget, contingency and changes.",
    icon: "bar-chart",
  },
  {
    title: "Occupied-property expertise",
    description:
      "Experience phasing work around residents, guests and tenants.",
    icon: "building",
  },
  {
    title: "Local Southern California knowledge",
    description:
      "Familiarity with Los Angeles and Orange County jurisdictions and permitting.",
    icon: "map-pin",
  },
  {
    title: "Safety and quality first",
    description:
      "Clean, secure job sites and quality checks at every phase.",
    icon: "shield-check",
  },
  {
    title: "Bilingual communication",
    description:
      "English and Spanish communication with residents, crews and stakeholders.",
    icon: "languages",
  },
];

export interface MarketItem {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
}

export const markets: readonly MarketItem[] = [
  {
    title: "Multifamily",
    description:
      "Apartment renovations, unit turns and ground-up communities that protect occupancy and rents.",
    image: "/images/market-multifamily.jpg",
    alt: "Contemporary multi-story apartment community exterior featuring private balconies",
  },
  {
    title: "Hospitality",
    description:
      "Hotel renovations and repositioning phased to keep rooms available and guests comfortable.",
    image: "/images/market-hospitality.jpg",
    alt: "Illuminated boutique hotel exterior and pool courtyard at dusk",
  },
  {
    title: "Commercial",
    description:
      "Office, retail and commercial property improvements that help owners lease and retain tenants.",
    image: "/images/market-commercial.jpg",
    alt: "Modern glass-and-steel commercial office towers in a business district",
  },
  {
    title: "Education & Institutional",
    description:
      "Learning, civic and community facilities built safely around students, staff and the public.",
    image: "/images/market-education.jpg",
    alt: "Brick and limestone educational campus building overlooking a landscaped green quad",
  },
  {
    title: "Industrial & Mixed-Use",
    description:
      "Warehouse, flex and mixed-use projects that combine operational efficiency with long-term value.",
    image: "/images/market-industrial.jpg",
    alt: "High-bay industrial warehouse interior with exposed steel trusses and racking systems",
  },
  {
    title: "Residential Development",
    description:
      "New homes, ADUs and small residential developments for investors and developers.",
    image: "/images/market-residential.jpg",
    alt: "Newly built Southern California modern residential home with clean stucco lines and glass sliders",
  },
];

export interface FeaturedProjectItem {
  readonly title: string;
  readonly market: string;
  readonly service: string;
  readonly location: string;
  readonly image: string;
  readonly alt: string;
}

export const featuredProjects: readonly FeaturedProjectItem[] = [
  {
    title: "Boutique Hotel Guestroom Renovation",
    market: "Hospitality",
    service: "Renovation & Modernization",
    location: "Los Angeles, CA",
    image: "/images/project-hotel.jpg",
    alt: "Renovated boutique hotel guestroom with custom slatted wood headboard and warm bedside lighting",
  },
  {
    title: "Apartment Community Repositioning",
    market: "Multifamily",
    service: "Renovation & Modernization",
    location: "Orange County, CA",
    image: "/images/project-apartments.jpg",
    alt: "Repositioned brick multifamily apartment community exterior with updated balconies and landscaping",
  },
  {
    title: "Warehouse to Creative Office Conversion",
    market: "Industrial & Mixed-Use",
    service: "Adaptive Reuse",
    location: "Los Angeles, CA",
    image: "/images/project-warehouse-office.jpg",
    alt: "Converted industrial warehouse creative office with exposed concrete ceiling, steel beams and conference table",
  },
];

export type ProcessIconName =
  | "search"
  | "calculator"
  | "pencil-ruler"
  | "truck"
  | "hard-hat"
  | "flag";

export interface ProcessStepItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: ProcessIconName;
}

export const processSteps: readonly ProcessStepItem[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We learn your property, goals, budget and timeline, and visit the site.",
    icon: "search",
  },
  {
    number: "02",
    title: "Preconstruction",
    description:
      "Estimates, schedules and constructability reviews build cost and schedule confidence.",
    icon: "calculator",
  },
  {
    number: "03",
    title: "Design Coordination",
    description:
      "We coordinate architects, engineers and consultants so drawings are buildable and permit-ready.",
    icon: "pencil-ruler",
  },
  {
    number: "04",
    title: "Mobilization",
    description:
      "Trade partners, materials, logistics and safety plans are in place before work begins.",
    icon: "truck",
  },
  {
    number: "05",
    title: "Construction",
    description:
      "Disciplined field management, quality checks and regular owner reporting.",
    icon: "hard-hat",
  },
  {
    number: "06",
    title: "Completion",
    description:
      "Final inspections, punch list, closeout documents and a smooth turnover.",
    icon: "flag",
  },
];

export type CredentialIconName =
  | "badge-check"
  | "file-badge"
  | "shield-check"
  | "hard-hat";

export interface CredentialItem {
  readonly title: string;
  readonly description: string;
  readonly icon: CredentialIconName;
}

export const credentials: readonly CredentialItem[] = [
  {
    title: "Certified Minority Business Enterprise",
    description:
      "Nationally certified through the Southern California Minority Supplier Development Council.",
    icon: "badge-check",
  },
  {
    title: "California Contractor License",
    description:
      "CSLB license classification and number provided by Incan.",
    icon: "file-badge",
  },
  {
    title: "Insurance & Bonding",
    description:
      "General liability, workers' compensation and bonding details provided by Incan.",
    icon: "shield-check",
  },
  {
    title: "Safety Program",
    description:
      "Company safety program, training and certifications provided by Incan.",
    icon: "hard-hat",
  },
];

export interface CtaData {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly alt: string;
}

export const ctaData: CtaData = {
  eyebrow: "Start the Conversation",
  title: "Planning a renovation, repositioning or new build?",
  description:
    "Tell us about your property, goals and timeline. Our team will follow up to schedule a project conversation.",
  image: "/images/cta.jpg",
  alt: "Multi-story commercial building under construction with tower cranes against the sky",
};
