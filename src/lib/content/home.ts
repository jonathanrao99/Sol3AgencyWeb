import { assets } from "@/lib/assets";

export const hero = {
  eyebrow: "designlab",
  title: "Web design agency for digital businesses",
  description:
    "We build stunning websites for digital businesses and founders. To find out more, watch the video below and book a call.",
  primaryCta: { label: "Book a call", href: "/book-a-call" },
  secondaryCta: { label: "Get a free re-design", href: "/redesign" },
  videoPoster: assets.heroVideoPoster,
  videoAlt: "Project showcase preview",
};

export const process = {
  pre: "Process",
  titleLine1: "Receive your",
  titleLine2: "website in two weeks",
  steps: [
    {
      step: "1",
      title: "Choose a plan",
      body: "Choose one of our website packs - Starter or Pro.",
    },
    {
      step: "2",
      title: "Pick a style",
      body: "After getting started, we propose different styles to choose from.",
    },
    {
      step: "3",
      title: "Receive website",
      body: "In the next 2 weeks, you’ll receive your finished website.",
    },
  ],
};

export const featuredStrip = {
  pre: "featured in",
  credit: "Built At Lightspeed",
};

export const benefits = {
  pre: "Benefits",
  titleLine1: "Why choose a",
  titleLine2: "designlab website...",
  items: [
    {
      title: "Unbeatable prices",
      body: "Our websites are not only stunning but also affordable.",
    },
    {
      title: "World class quality",
      body: "Every single client receives a world class website.",
    },
    {
      title: "Booking systems",
      body: "If your product requires consultations - we got you.",
    },
    {
      title: "Built to sell",
      body: "Every website is built with best practices in mind.",
    },
    {
      title: "Copywriting included",
      body: "Our team can also help you with any copy on your new site.",
    },
    {
      title: "Personalized design",
      body: "Every website is personalized to your brand.",
    },
    {
      title: "Quick turnaround",
      body: "Your website will be ready within 2 weeks of starting.",
    },
    {
      title: "Aesthetic design",
      body: "Aesthetic design built to match your brand.",
    },
  ],
};

export const testimonials = {
  pre: "Testimonials",
  titleLine1: "Hear from",
  titleLine2: "founders like you...",
  items: [
    {
      quote:
        "The template I used was the perfect setup for showcasing my portfolio and professional experience. It is helpful for anyone seeking employment in the design industry. For someone who is new to UI/UX and is unfamiliar with a web builder it is exactly what someone should be looking for. Another, positive experience was the support and method it was delivered.",
      initials: "JG",
      name: "Jeff Grampovnik",
      role: "Design Professional",
    },
    {
      quote:
        "WOW, the template is next-level awesome; everything is super slick, fast, and easy to edit. Even the placeholder copy and images are great; you can literally have a turnkey AI website live in less than an hour. 100% recommend grabbing it.",
      initials: "J",
      name: "Jonathan",
      role: "AI Architect",
    },
    {
      quote:
        "Thank you very much Wize Templates for helping me with my site. I purchased one of their templates and the support I received has been truly amazing. They are experts, I truly recommend their services 100%!",
      name: "Manu Tyreeke",
      role: "Agency Owner",
    },
  ],
};

export const portfolioPreview = {
  preOurWork: "Our work",
  titleOurWorkLine1: "Explore some of",
  titleOurWorkLine2: "our designs...",
  prePortfolio: "Portfolio",
  titlePortfolio: "Our work speaks best...",
  viewAll: { label: "View all projects", href: "/projects" },
};

export const team = {
  titleLine1: "Meet your",
  titleLine2: "new web design team",
  members: [
    {
      name: "Teodor Iliev",
      role: "Web Designer",
      href: "https://linkedin.com/",
    },
    {
      name: "Alex Spasov",
      role: "Framer Developer",
      href: "https://linkedin.com/",
    },
  ],
};

export const pricing = {
  pre: "Pricing",
  titleLine1: "Two simple packs,",
  titleLine2: "maximum value",
  packs: [
    {
      name: "Starter Pack",
      description: "Suitable for websites up to three pages.",
      features: [
        "Personalized design",
        "Interactive animations",
        "SEO optimized",
        "Booking system",
        "Finished site in 2 weeks",
      ],
      cta: { label: "Book a call for Starter Pack", href: "/book-a-call" },
    },
    {
      name: "Pro Pack",
      description: "Suitable for websites with 5+ pages.",
      features: [
        "Personalized design, Interactive animations, SEO optimized, Booking system",
        "Finished site in up to 2 weeks",
        "Up to 10 CMS collections like blog",
      ],
      cta: { label: "Book a call for Pro Pack", href: "/book-a-call" },
      featured: true,
    },
  ],
  addons: [
    {
      name: "Maintenance",
      description:
        "Up to 4 hours of work per month - help with adding articles, adding services, etc.",
      price: "from $399/mo",
    },
    {
      name: "Migration",
      description:
        "Help with migration from an old website, adding 301 redirects, migrating blog, etc.",
      price: "Prices on request",
    },
  ],
};

export const faqSection = {
  pre: "FAQ",
  titleLine1: "Frequently asked",
  titleLine2: "questions",
};
