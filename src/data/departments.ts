export interface Department {
  id: string;
  name: string;
  summary: string;
  editorialNote: string;
  image: string;
  imageAlt: string;
}

export const CORE_DEPARTMENTS: Department[] = [
  {
    id: "produce",
    name: "Produce",
    summary:
      "Seasonal vegetables, crisp leafy greens, and fresh fruit arranged for effortless daily selection.",
    editorialNote:
      "Bright, open displays designed so households can inspect freshness at a glance.",
    image: "/images/dept-produce.svg",
    imageAlt: "Illustrative basket of fresh leafy greens, tomatoes, and seasonal produce",
  },
  {
    id: "rice-and-pulses",
    name: "Rice and pulses",
    summary:
      "Everyday grains, aromatic rice varieties, and wholesome lentils that anchor home-cooked meals.",
    editorialNote:
      "Cleanly organised staples supporting familiar regional cooking traditions.",
    image: "/images/dept-rice-pulses.svg",
    imageAlt: "Illustrative bowls of rice grains and golden and red lentils",
  },
  {
    id: "dairy",
    name: "Dairy",
    summary:
      "Fresh milk, creamy curd, paneer, and cultured butter kept chilled for daily kitchen use.",
    editorialNote:
      "Maintained in temperature-controlled cases for consistent everyday freshness.",
    image: "/images/dept-dairy.svg",
    imageAlt: "Illustrative glass milk bottle, bowl of curd, and fresh paneer",
  },
  {
    id: "cooking-essentials",
    name: "Cooking essentials",
    summary:
      "Cooking oils, whole spices, aromatic herbs, and pantry condiments for everyday tempering and seasoning.",
    editorialNote:
      "Thoughtfully grouped so kitchen staples are easy to locate on every visit.",
    image: "/images/dept-cooking-essentials.svg",
    imageAlt: "Illustrative cooking oil cruet, spice bowls, and fresh curry leaves",
  },
  {
    id: "snacks",
    name: "Snacks",
    summary:
      "Crisp tea-time savouries, roasted nuts, and light bites suited for family gatherings and evenings.",
    editorialNote:
      "A balanced mix of traditional favourites and everyday pantry snacks.",
    image: "/images/dept-snacks.svg",
    imageAlt: "Illustrative plate of traditional savoury snacks alongside a warm cup of tea",
  },
  {
    id: "home-care",
    name: "Home care",
    summary:
      "Practical cleaning, laundry, and household essentials to keep every room of the home cared for.",
    editorialNote:
      "Clear, uncluttered shelving for quick and straightforward household restocking.",
    image: "/images/dept-home-care.svg",
    imageAlt: "Illustrative amber bottle and neatly folded household towels",
  },
];
