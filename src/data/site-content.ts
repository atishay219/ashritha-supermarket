export interface NavLink {
  label: string;
  href: string;
}

export const SITE_IDENTITY = {
  brandName: "Ashritha Supermarket",
  groupName: "Part of Ashritha Group",
  tagline: "Fresh everyday essentials, close to home.",
  description:
    "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.",
  copyrightNotice: "Ashritha Supermarket · Part of Ashritha Group",
} as const;

export const PRIMARY_NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/departments" },
  { label: "Experience", href: "/experience" },
  { label: "Stores", href: "/stores" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Departments", href: "/departments" },
  { label: "Experience", href: "/experience" },
  { label: "Stores", href: "/stores" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

export const HERO_CONTENT = {
  eyebrow: "Part of Ashritha Group",
  headline: "Fresh everyday essentials, close to home.",
  supportingText:
    "Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.",
  primaryAction: {
    label: "Find a store",
    href: "/stores",
  },
  secondaryAction: {
    label: "Explore departments",
    href: "/departments",
  },
  image: "/images/hero-store.svg",
  imageAlt:
    "Illustrative view of a welcoming Ashritha Supermarket fresh produce and pantry aisle",
} as const;

export const CORPORATE_INTRO = {
  eyebrow: "Our Brand",
  heading: "A neighbourhood supermarket built around everyday trust",
  body: "Ashritha Supermarket brings together fresh produce, daily kitchen staples, and household care in calm, thoughtfully arranged neighbourhood stores. As part of Ashritha Group, we focus on clarity, warmth, and an unhurried in-store experience for families and local communities.",
  ctaLabel: "Read about Ashritha Supermarket",
  ctaHref: "/about",
} as const;

export const CONTACT_HELP_TOPICS = [
  {
    title: "In-store assistance",
    description:
      "Speak with store team members in person for help finding aisles, departments, or everyday essentials.",
  },
  {
    title: "Store locations & visits",
    description:
      "Use our store directory to browse sample neighbourhood store entries while verified locations are being finalised.",
  },
  {
    title: "Corporate & group enquiries",
    description:
      "Official phone numbers, email addresses, and verified directions links will be published here once supplied.",
  },
] as const;
