/* ==========================================================
   NAA-WUNI VELA · SITE DATA
   One place for products, people and contact details.
   Every page (home, order, assistant) reads from here.
   ========================================================== */
(function () {
  "use strict";

  const CONTACT = {
    phoneDisplay: "+233 (055) 655 9201",
    phoneHref: "tel:+233556559201",
    whatsapp: "233556559201",
    email: "dobiastephen86@gmail.com",
    hours: "Mon to Fri, 8AM to 5PM GMT",
    location: "Boaterigu, Bunkpurugu-Nakpanduri District",
    region: "North East Region, Ghana",
  };

  const CONFIG = {
    formspree: "https://formspree.io/f/mnjjgnpz",
    youtubeId: "7XmZUcGAlCU",
    currency: "GHc",
    cartKey: "nwv_cart_v1",
    themeKey: "naawuni_theme",
  };

  /* Products. `aliases` keeps old links like order.html?product=shea-butter-250g working. */
  const PRODUCTS = [
    {
      id: "pure-shea-4kg",
      aliases: ["shea-butter-250g"],
      family: "pure",
      name: "Pure Shea Butter",
      size: "4kg tub",
      orderName: "Pure Shea Butter (4kg)",
      tagline: "Raw. Unrefined. Grade A.",
      description:
        "100% natural, unrefined shea butter straight from Ghana. Perfect for skin and hair care.",
      price: 250,
      image: "assets/web/product-pure-4kg.webp",
      studio: false,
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
      description:
        "Natural shea butter or with essential oils. Gentle and nourishing.",
      price: 25,
      image: "assets/web/product-whipped-small.webp",
      studio: true,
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
      description:
        "Natural shea butter or with essential oils. Gentle and nourishing.",
      price: 40,
      image: "assets/web/product-whipped-medium.webp",
      studio: true,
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
      description:
        "Natural shea butter or with essential oils. Gentle and nourishing.",
      price: 60,
      image: "assets/web/product-whipped-large.webp",
      studio: true,
      features: ["Natural Fragrance", "Eco-friendly"],
      badge: "New",
    },
  ];

  const COMING_SOON = {
    name: "Shea Soap with Essential Oils",
    tagline: "Handcrafted with love",
    description:
      "A premium soap made with natural shea butter and essential oils. Coming soon.",
    image: "assets/web/product-soap.webp",
  };

  const TEAM = [
    {
      name: "Stephen Andrews Dobia",
      role: "Founder & CEO",
      bio: "Visionary leader with 3+ years in sustainable agriculture and premium shea products. Passionate about empowering local communities.",
      image: "assets/web/team/stephen.webp",
      social: {
        facebook: "https://www.fb.com/l/6lp1kJRRR",
        instagram:
          "https://www.instagram.com/invites/contact/?igsh=4jksbir9p26p&utm_content=u5imiah",
        linkedin:
          "https://www.linkedin.com/in/stephen-andrews-dobia-298733322/?originalSubdomain=gh",
      },
    },
    {
      name: "Ayeh Kwabena-Koranteng William",
      role: "Sales & Marketing Director",
      bio: "Expert in market analytics and international sales. Leads our global expansion efforts.",
      image: "assets/web/team/william.webp",
    },
    {
      name: "Mr. Francis Nibanje Siibu",
      role: "Advisor & Mentor, Sustainability",
      bio: "Provides strategic guidance on sustainable development practices and community benefits.",
      image: "assets/web/team/mr-francis.webp",
    },
    {
      name: "Mr. John Wobil",
      role: "Business Coach",
      bio: "Provides essential mentorship in business development and strategic planning.",
      image: "assets/web/team/mr-john.webp",
    },
    {
      name: "Jacob Tser Doku",
      role: "Head of Development",
      bio: "Expert in web development and digital innovation. Ensures our online presence reflects our brand excellence.",
      image: "assets/web/team/jacob.webp",
      social: {
        facebook: "https://www.facebook.com/jacob.tser/",
        twitter: "https://x.com/JacobTser418",
        linkedin:
          "https://www.linkedin.com/in/jacob-tser-doku-1360a8202/overlay/contact-info/",
        github: "https://github.com/jacobtser",
        globe: "https://angelbluef65-tech.github.io/my_portfolio/",
      },
    },
    {
      name: "Mma Alima",
      role: "Women's Collective Lead",
      bio: "Coordinates and organizes local women for sustainable shea production. Community leader and advocate.",
      image: "assets/web/team/mma.webp",
    },
  ];

  const SUPPORTERS = [
    {
      name: "Mr. Obed Nyarko",
      role: "Mentor & Conservation Expert",
      bio: "Sir Obed provided financial support to the Naa-Wuni Vela Empowering Project in 2025, contributing significantly to the growth and progress of the project. His belief in our vision continues to motivate and encourage our team.",
      image: "assets/web/team/mr-obed-nyarko.webp",
    },
  ];

  const TESTIMONIALS = [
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

  function findProduct(id) {
    if (!id) return null;
    return (
      PRODUCTS.find((p) => p.id === id) ||
      PRODUCTS.find((p) => (p.aliases || []).includes(id)) ||
      null
    );
  }

  function money(n) {
    return CONFIG.currency + " " + Number(n || 0).toFixed(2);
  }

  window.NWV = Object.freeze({
    CONTACT,
    CONFIG,
    PRODUCTS,
    COMING_SOON,
    TEAM,
    SUPPORTERS,
    TESTIMONIALS,
    findProduct,
    money,
  });
})();
