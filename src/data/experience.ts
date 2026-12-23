export interface ExperiencePillar {
  title: string;
  description: string;
}

export interface KitchenStory {
  id: string;
  title: string;
  subtitle: string;
  story: string;
  departmentsFeatured: string[];
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    title: "Calm, readable aisles",
    description:
      "Stores are laid out with clear sightlines and spacious walkways so finding daily essentials feels unhurried.",
  },
  {
    title: "Attention to daily freshness",
    description:
      "Placeholder copy pending client verification: fresh produce and chilled dairy are curated with care for everyday household cooking.",
  },
  {
    title: "Warm neighbourhood welcome",
    description:
      "Friendly in-store teams focused on helpful guidance without cluttered displays or noisy promotional distractions.",
  },
];

export const KITCHEN_STORIES: KitchenStory[] = [
  {
    id: "tomato-pappu",
    title: "Tomato Pappu",
    subtitle: "Comforting lentil warmth for weekday lunches",
    story:
      "A familiar household favourite built around golden toor dal, ripe red tomatoes, and a fragrant tempering of mustard seeds, cumin, and fresh curry leaves.",
    departmentsFeatured: ["Rice and pulses", "Produce", "Cooking essentials"],
  },
  {
    id: "lemon-rice",
    title: "Lemon Rice",
    subtitle: "Bright citrus notes for busy mornings",
    story:
      "Steamed rice folded with golden turmeric, crisp roasted peanuts, fresh green chillies, and bright lemon juice — simple, vibrant, and deeply comforting.",
    departmentsFeatured: ["Rice and pulses", "Cooking essentials", "Produce"],
  },
  {
    id: "vegetable-upma",
    title: "Vegetable Upma",
    subtitle: "Wholesome warmth to start the day",
    story:
      "Soft roasted semolina simmered with finely diced seasonal vegetables, ginger, and curry leaves for a nourishing breakfast shared around the table.",
    departmentsFeatured: ["Produce", "Cooking essentials"],
  },
];
