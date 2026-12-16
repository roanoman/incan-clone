export interface SiteInfo {
  readonly name: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly email: string;
  readonly emailHref: string;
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
