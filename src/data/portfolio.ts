import calculaderia from "../assets/projects/calculaderia.jpg";
import planningPoker from "../assets/projects/planning-poker.png";
import guiaMelhorReview from "../assets/projects/guia-melhor-review.png";
import ballCatcher from "../assets/projects/ball-catcher.png";
import pokeMcp from "../assets/projects/pokemcp.png";

export const featuredProjects = [
  {
    number: "01",
    title: "Calculaderia",
    category: "Financial calculators",
    description:
      "A collection of free calculators for everyday financial questions—from compound interest to loans and taxes. I built it to make useful answers quick and easy to find.",
    proof: ["~300 monthly users", "50+ useful tools"],
    image: calculaderia,
    imageAlt: "Calculaderia home page showing a library of financial calculators",
    links: [
      { label: "Visit website", href: "https://www.calculaderia.com.br/en" },
    ],
  },
  {
    number: "02",
    title: "Planning Poker",
    category: "Team estimation tool",
    description:
      "A simple planning poker app for remote teams. Create a room, share the link, vote, and move on without turning estimation into another meeting about the tool.",
    proof: ["Real-time rooms", "Powered by WebSockets"],
    image: planningPoker,
    imageAlt: "Planning Poker room interface for agile estimation",
    links: [
      { label: "Try it", href: "https://poker.saulofaria.com" },
      {
        label: "View source",
        href: "https://github.com/saulodefaria/planning-poker",
      },
    ],
  },
];

export const moreProjects = [
  {
    number: "03",
    title: "Guia Melhor Review",
    category: "Review and publishing platform",
    description:
      "A review site that helps people compare products without opening dozens of tabs. Behind it is a fully automated AI workflow for research, writing, and publishing.",
    proof: "~100 monthly users",
    image: guiaMelhorReview,
    imageAlt: "Guia Melhor Review website showing product review guides and comparisons",
    liveUrl: "https://www.guiamelhorreview.com.br",
  },
  {
    number: "04",
    title: "Ball Catcher",
    category: "Computer-vision game",
    description:
      "A browser game controlled by hand movements through the webcam. I built it as an experiment in computer vision, interaction design, and fast feedback.",
    proof: "Next.js · TypeScript · Hand tracking",
    image: ballCatcher,
    imageAlt: "Ball Catcher pixel-art title screen with difficulty options and a Start Game button",
    liveUrl: "https://catch.saulofaria.com",
    repoUrl: "https://github.com/saulodefaria/ball-catcher-next",
  },
  {
    number: "05",
    title: "PokéMCP",
    category: "Open-source AI tool",
    description:
      "An open-source MCP server that lets AI assistants query PokéAPI v2. It is built in Python with FastMCP and designed to be easy to run locally.",
    proof: "Python · FastMCP",
    image: pokeMcp,
    imageAlt: "PokéMCP repository preview with Pokémon illustrations",
    repoUrl: "https://github.com/saulodefaria/pokemcp",
  },
];

export const experience = [
  {
    company: "Shippo",
    website: "https://goshippo.com/",
    period: "2025—Now",
    role: "Senior Software Engineer",
    summary:
      "Started in the financial systems behind a global shipping platform, now building fulfillment services: pick, pack, print, and verify.",
    outcomes: [
      "Drove a critical workflow from 37 incidents to zero.",
      "Reduced invoice-save P99 latency by as much as 48.3%.",
      "Cut charge processing from 27.1s to 6.5s.",
      "Led the development of Click to Print.",
    ],
    stack: "Python · React · TypeScript · Go · PostgreSQL · Kafka · Kubernetes · Distributed systems",
  },
  {
    company: "Heal.me",
    website: "https://heal.me/",
    period: "2024—2025",
    role: "Senior Software Engineer | Engineering Manager",
    summary:
      "I led a three-engineer squad improving how practitioners build their websites, take payments, and get found.",
    outcomes: [
      "Raised website-builder NPS from 36 to 79.",
      "Reduced builder churn from 60%+ to under 10%.",
      "Improved checkout conversion by 21% and average cart value by 11%.",
      "Brought search latency from 20s to under 3s.",
    ],
    stack: "React · Ruby on Rails · Stripe · SEO",
  },
  {
    company: "Sua Quadra",
    website: "https://www.suaquadra.com.br/",
    period: "2023—2024",
    role: "Full Stack Engineer",
    summary: "I worked on the marketplace growth initiatives, delivering strong results in SEO and organic traffic.",
    outcomes: [
      "Scaled indexed pages from 5K to 3M.",
      "Increased organic traffic by 65%.",
      "Reached 90%+ tracking quality across the funnel.",
    ],
    stack: "Next.js · TypeScript · Go · GCP · Kubernetes",
  },
  {
    company: "Buser",
    website: "https://www.buser.com.br/",
    period: "2021—2023",
    role: "Product Manager",
    summary: "As a product manager, I led seven engineers across growth, operations, and marketplace projects.",
    outcomes: [
      "Launched a new channel worth 15% of the company's annual revenue.",
      "Generated seven figures in new annual revenue.",
      "Reduced manual operations work by 66%.",
      "Cut bus-stop mapping delays by 50%.",
    ],
    stack: "Product strategy · Data · Growth · Team leadership",
  },
  {
    company: "2S Nutrition",
    period: "2019—2022",
    role: "Founder & Software Engineer",
    summary:
      "I built a direct-to-consumer nutrition company, including the product, software, growth, and day-to-day operations.",
    outcomes: [
      "Grew to 10K+ paying customers.",
      "Built subscriptions and LTV-focused retention systems.",
      "Improved revenue per session by 47% through funnel work.",
    ],
    stack: "Company building · E-commerce · Growth · Payments · Analytics",
  },
  {
    company: "Mr A Tech",
    period: "2013—2019",
    role: "Founder & Software Engineer",
    summary:
      "I started my career building custom software for clients and learned early to care about the business result, not just the code.",
    outcomes: [
      "Earned an NPS of 100 across client work.",
      "Used product experiments to improve ARPU by as much as 60%.",
      "Worked on several projects across frontend, infrastructure, databases, and integrations.",
    ],
    stack: "PHP · Node.js · React · Consulting",
  },
];

export const principles = [
  {
    number: "01",
    title: "Focus on the result",
    copy: "Before deciding what to build, I want to understand what should change for the user or the business.",
  },
  {
    number: "02",
    title: "Keep it simple",
    copy: "Good software should be easy for the next person to reason about, operate, and change.",
  },
  {
    number: "03",
    title: "Iterate quickly",
    copy: "Talk to users, read the data, and check production. Assumptions get better when they meet reality.",
  },
];

export const metrics = [
  ["+ $10M", "annual revenue"],
  ["10K+", "customers from zero"],
  ["37 → 0", "production incidents"],
  ["5K → 3M", "indexed pages"],
];
