/* All site content in one typed module. The order page, bag and assistant read from here. */

export const CONTACT = {
  phoneDisplay: "+233 (055) 655 9201",
  phoneHref: "tel:+233556559201",
  whatsapp: "233556559201",
  email: "dobiastephen86@gmail.com",
  hours: "Mon to Fri, 8AM to 5PM GMT",
  location: "Boaterigu, Bunkpurugu-Nakpanduri District",
  region: "North East Region, Ghana",
} as const;

export const CONFIG = {
  formspree: "https://formspree.io/f/mnjjgnpz",
  youtubeId: "7XmZUcGAlCU",
  currency: "GHc",
  cartKey: "nwv_cart_v1",
  themeKey: "naawuni_theme",
  tawk: "https://embed.tawk.to/6a55a19a34f51a1d4ab7aef6/1jtf7uh68",
} as const;

export type ProductFamily = "pure" | "whipped";

export interface Product {
  id: string;
  /** Old ids, so links like order.html?product=shea-butter-250g keep working. */
  aliases: string[];
  family: ProductFamily;
  name: string;
  size: string;
  /** The exact name the business already receives in order emails. */
  orderName: string;
  tagline: string;
  description: string;
  price: number;
  image: string;
  features: string[];
  badge: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "pure-shea-4kg",
    aliases: ["shea-butter-250g"],
    family: "pure",
    name: "Pure Shea Butter",
    size: "4kg tub",
    orderName: "Pure Shea Butter (4kg)",
    tagline: "Raw. Unrefined. Grade A.",
    description: "100% natural, unrefined shea butter straight from Ghana. Perfect for skin and hair care.",
    price: 250,
    image: "/images/product-pure-4kg.webp",
    features: ["Unrefined", "Grade A", "No Additives"],
    badge: "Best Seller",
  },
  {
    id: "whipped-small",
    aliases: ["purely whipped shea"],
    family: "whipped",
    name: "Whipped Shea Butter",
    size: "Small",
    orderName: "Whipped Shea butter",
    tagline: "Light, airy and soft.",
    description: "Natural shea butter or with essential oils. Gentle and nourishing.",
    price: 25,
    image: "/images/product-whipped-small.webp",
    features: ["Natural Fragrance", "Eco-friendly"],
    badge: "New",
  },
  {
    id: "whipped-medium",
    aliases: ["Whipped shea"],
    family: "whipped",
    name: "Whipped Shea Butter",
    size: "Medium",
    orderName: "Whipped shea (Medium size)",
    tagline: "Light, airy and soft.",
    description: "Natural shea butter or with essential oils. Gentle and nourishing.",
    price: 40,
    image: "/images/product-whipped-medium.webp",
    features: ["Natural Fragrance", "Eco-friendly"],
    badge: "New",
  },
  {
    id: "whipped-large",
    aliases: ["Whipped Shea"],
    family: "whipped",
    name: "Whipped Shea Butter",
    size: "Large",
    orderName: "Whipped shea (Large)",
    tagline: "Light, airy and soft.",
    description: "Natural shea butter or with essential oils. Gentle and nourishing.",
    price: 60,
    image: "/images/product-whipped-large.webp",
    features: ["Natural Fragrance", "Eco-friendly"],
    badge: "New",
  },
];

export type SocialKey = "facebook" | "instagram" | "linkedin" | "twitter" | "github" | "globe";

export interface Person {
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: Partial<Record<SocialKey, string>>;
}

export const TEAM: Person[] = [
  {
    name: "Stephen Andrews Dobia",
    role: "Founder & CEO",
    bio: "Visionary leader with 3+ years in sustainable agriculture and premium shea products. Passionate about empowering local communities.",
    image: "/images/team/stephen.webp",
    social: {
      facebook: "https://www.fb.com/l/6lp1kJRRR",
      instagram: "https://www.instagram.com/invites/contact/?igsh=4jksbir9p26p&utm_content=u5imiah",
      linkedin: "https://www.linkedin.com/in/stephen-andrews-dobia-298733322/?originalSubdomain=gh",
    },
  },
  {
    name: "Ayeh Kwabena-Koranteng William",
    role: "Sales & Marketing Director",
    bio: "Expert in market analytics and international sales. Leads our global expansion efforts.",
    image: "/images/team/william.webp",
  },
  {
    name: "Mr. Francis Nibanje Siibu",
    role: "Advisor & Mentor, Sustainability",
    bio: "Provides strategic guidance on sustainable development practices and community benefits.",
    image: "/images/team/mr-francis.webp",
  },
  {
    name: "Mr. John Wobil",
    role: "Business Coach",
    bio: "Provides essential mentorship in business development and strategic planning.",
    image: "/images/team/mr-john.webp",
  },
  {
    name: "Jacob Tser Doku",
    role: "Head of Development",
    bio: "Expert in web development and digital innovation. Ensures our online presence reflects our brand excellence.",
    image: "/images/team/jacob.webp",
    social: {
      facebook: "https://www.facebook.com/jacob.tser/",
      twitter: "https://x.com/JacobTser418",
      linkedin: "https://www.linkedin.com/in/jacob-tser-doku-1360a8202/overlay/contact-info/",
      github: "https://github.com/jacobtser",
      globe: "https://angelbluef65-tech.github.io/my_portfolio/",
    },
  },
  {
    name: "Mma Alima",
    role: "Women's Collective Lead",
    bio: "Coordinates and organizes local women for sustainable shea production. Community leader and advocate.",
    image: "/images/team/mma.webp",
  },
];

export const SUPPORTERS: Person[] = [
  {
    name: "Mr. Obed Nyarko",
    role: "Mentor & Conservation Expert",
    bio: "Sir Obed provided financial support to the Naa-Wuni Vela Empowering Project in 2025, contributing significantly to the growth and progress of the project. His belief in our vision continues to motivate and encourage our team.",
    image: "/images/team/mr-obed-nyarko.webp",
  },
];

export interface Testimonial {
  text: string;
  author: string;
  location: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    text: "Naa-Wuni Vela's shea butter has transformed my skincare routine. The quality is exceptional and my skin has never felt better!",
    author: "Grace",
    location: "Accra, Ghana",
  },
  {
    text: "As a professional esthetician, I only recommend the best products to my clients. Naa-Wuni Vela is now my go-to shea butter brand.",
    author: "Christabel",
    location: "Kumasi, Ghana",
  },
  {
    text: "Not only is the product amazing, but knowing it supports women in Ghana makes it even more special. Truly ethical beauty.",
    author: "Dora",
    location: "Kumasi, Ghana",
  },
  {
    text: "The best shea butter I've ever used! My family loves it for everything from skin care to minor burns and cuts.",
    author: "Madam Grace",
    location: "Kumasi, Ghana",
  },
  {
    text: "Outstanding quality and exceptional customer service. Their commitment to sustainability is truly inspiring.",
    author: "Linda Mburu",
    location: "Nalerigu, Ghana",
  },
];

export const STORY = {
  intro:
    "Naa-Wuni Vela means \u201cGod is Good\u201d. The project was founded by Stephen Andrews Dobia to empower rural women in the Bunkpurugu-Nakpanduri District.",
  paragraphs: [
    "Stephen Andrews DOBIA founded the Naa-Wuni Vela (God is Good) Shea Empowering Project to empower rural women in the Bunkpurugu-Nakpanduri District, North-East Region, Ghana through sustainable shea butter production and agroforestry practices guided by a mission to create economic opportunities and restore dignity through work, the project equips women with practical skills, production resources, and market access to transform shea processing into a reliable source of income.",
    "Driven by a vision of self-reliant and resilient communities, Naa-Wuni Vela Shea Empowering Project combines social impact with enterprise development to promote long-term sustainability. Through women-led leadership and environmentally conscious practices, the project strengthens a locally rooted shea value chain that creates economic opportunities, uplifts communities, and fosters inclusive development.",
  ],
  timeline: [
    {
      year: "2023",
      title: "The beginning",
      text: "Founded by Stephen Dobia with a vision to empower local women and share Ghana's premium shea butter with the world.",
    },
    {
      year: "2024",
      title: "First prototype",
      text: "The shea was birthed. This is where the theoretical knowledge was brought to life in a physical product.",
    },
    {
      year: "2025",
      title: "Sustainability certification",
      text: "Achieved organic and sustainable sourcing certifications, ensuring environmental responsibility.",
    },
  ],
};

export const IMPACT_STATS = [
  { value: 50, suffix: "", label: "Women empowered" },
  { value: 1000, suffix: "", label: "Trees to be planted" },
  { value: 25, suffix: "", label: "Jobs to be created" },
  { value: 50, suffix: "", label: "Youth to be trained" },
];

export const IMPACT_AREAS = [
  {
    title: "Women empowerment",
    text: "We work directly with women's cooperatives, providing fair wages, training, and support for sustainable livelihoods.",
    points: ["Fair trade", "Skills development programs", "Business mentorship", "Environmental sustainability"],
    image: "/images/women-collective.webp",
  },
  {
    title: "Community impact",
    text: "Repaired a long-ago spoiled borehole for the people of Boaterigu community to have access to clean and safe water.",
    points: ["Free water accessibility for all", "Clean and safe water for all", "Borehole maintenance", "Improved health outcomes"],
    image: "/images/borehole.webp",
  },
  {
    title: "Community impact & capacity building",
    text: "In 2025, the project made its first measurable community impact while acquiring basic production equipment to support local shea processing activities.",
    points: ["Organic farming methods", "Reforestation projects", "Eco-friendly packaging", "Water conservation"],
    image: "/images/processing-basins.webp",
  },
];

export const PROCESS_STEPS = [
  { title: "Gathered", text: "Shea nuts are collected from the trees around our community in the North East Region.", image: "/images/step-nuts.webp" },
  { title: "Sorted", text: "The women spread, dry and sort the nuts by hand, keeping only the best.", image: "/images/step-sorting.webp" },
  { title: "Pounded", text: "Kernels are crushed and ground into a rich paste, the way it has been done for generations.", image: "/images/step-pounding.webp" },
  { title: "Kneaded", text: "Together in the yard, the paste is kneaded with water until the butter rises.", image: "/images/step-kneading.webp" },
  { title: "Cooked", text: "The butter is gently heated and cleaned so only the pure oil remains.", image: "/images/step-cooking.webp" },
  { title: "Ready for you", text: "Set, whipped or packed into tubs, and sent to you with love from Boaterigu.", image: "/images/shea-leaf.webp" },
];

export const BENEFITS = [
  { title: "Skin care", text: "Softens and moisturises dry skin, naturally." },
  { title: "Hair care", text: "Perfect for hair and scalp, from root to tip." },
  { title: "Nothing added", text: "Raw, unrefined Grade A shea with no additives." },
  { title: "Fair and local", text: "Every jar supports the women of Boaterigu." },
];

export function findProduct(id: string | null | undefined): Product | null {
  if (!id) return null;
  return PRODUCTS.find((p) => p.id === id) ?? PRODUCTS.find((p) => p.aliases.includes(id)) ?? null;
}

export function money(n: number): string {
  return `${CONFIG.currency} ${Number(n || 0).toFixed(2)}`;
}
