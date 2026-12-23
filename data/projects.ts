import type { SkillId } from "./skills";

export type Project = {
  id: string;
  name: string;
  kind: string;
  /** Shown on the project page and in the cards. */
  summary: string;
  /** Shown on the home page. **Two stars** make a word bold. */
  home: string;
  tags: string[];
  facts: { label: string; value: string }[];
  built: string[];
  hardPart?: string;
  link?: { href: string; label: string };
  skills: SkillId[];
};

export const projects: Project[] = [
  {
    id: "hea",
    name: "Hea by Pink Bubbles",
    kind: "Client work, live now",
    summary: "A website for a real fashion boutique. I built the whole front end and put it online.",
    home: "A real fashion boutique, **live online**. I built and deployed it, with collections, a video lookbook and one-tap WhatsApp messages.",
    tags: [
      "React",
      "TailwindCSS",
      "FramerMotion"
    ],
    facts: [
      {
        label: "My role",
        value: "Front end developer"
      },
      {
        label: "Type",
        value: "Client work"
      },
      {
        label: "Status",
        value: "Live"
      }
    ],
    built: [
      "Collection pages that show the clothes by colour and style",
      "A video lookbook and the founder's story",
      "A WhatsApp button, so customers can message the shop in one tap",
      "Deployed to a live domain"
    ],
    link: {
      href: "https://heabypinkbubbles.in/",
      label: "Visit the live site"
    },
    skills: [
      "react",
      "javascript",
      "tailwindcss",
      "git"
    ]
  },
  {
    id: "konikkara",
    name: "Konikkara Jewellery UAE",
    kind: "Client work at Tron Digital, live now",
    summary: "A website for Konikkara Jewellery, a Kerala jewellery company in Dubai. I built it in React for a Tron Digital client, and it is live now.",
    home: "A **live website** for a Kerala jewellery company in Dubai. I built it in React for a Tron Digital client, with a contact form that sends messages straight to WhatsApp.",
    tags: [
      "React",
      "Vite",
      "JavaScript"
    ],
    facts: [
      {
        label: "My role",
        value: "React developer"
      },
      {
        label: "Where",
        value: "Tron Digital, client project"
      },
      {
        label: "Status",
        value: "Live"
      }
    ],
    built: [
      "A one-page site with Home, About, Collections and Contact sections",
      "A contact form that sends the customer's name, email and message straight to WhatsApp",
      "An Enquiry button and a floating WhatsApp button, so customers can message the shop in one tap",
      "A menu that folds away on phones, and links to the shop's Instagram and Facebook"
    ],
    link: {
      href: "https://konikkarajewelleryuae.com/",
      label: "Visit the live site"
    },
    skills: [
      "react",
      "javascript",
      "git"
    ]
  },
  {
    id: "marketing",
    name: "AI Digital Marketing Platform",
    kind: "In development",
    summary: "A platform that helps small business owners manage and automate their marketing.",
    home: "Helps small business owners manage and automate their marketing. I work on the front end, back end, database and AI integrations, and I've connected the Gemini, Google Places and Instagram APIs.",
    tags: [
      "AI",
      "React",
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL"
    ],
    facts: [
      {
        label: "My role",
        value: "Full stack developer"
      },
      {
        label: "Type",
        value: "AI product"
      },
      {
        label: "Status",
        value: "In development"
      }
    ],
    built: [
      "Front end in Next.js and React, back end in NestJS, all in TypeScript",
      "PostgreSQL database design with Prisma",
      "AI features connected through the Gemini API",
      "Google Places and Instagram Graph API integrations"
    ],
    hardPart: "I came from a MERN background, so I taught myself Next.js, NestJS, Prisma and PostgreSQL to build this.",
    skills: [
      "nextjs",
      "react",
      "nestjs",
      "typescript",
      "postgresql",
      "git"
    ]
  },
  {
    id: "carbon",
    name: "Carbon Emission Tracker",
    kind: "Research dissertation",
    summary: "My final-year research dissertation, built with the MERN stack. It works out your carbon footprint from daily activity, then predicts the next 7 days.",
    home: "My **final-year research dissertation**, built with the **MERN stack**. It turns your travel, food and energy use into a carbon footprint, then **predicts your next 7 days** with linear regression. 19 API endpoints, dashboards and an admin panel, all on DEFRA data.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    facts: [
      {
        label: "My role",
        value: "Everything, on my own"
      },
      {
        label: "Type",
        value: "Final-year research dissertation"
      },
      {
        label: "Stack",
        value: "MERN"
      }
    ],
    built: [
      "Log travel, food and energy, and get emissions calculated with DEFRA data",
      "Prediction with linear regression: one model each for travel, food and energy",
      "Daily, weekly and prediction charts on a dashboard",
      "19 API endpoints with JWT login and hashed passwords"
    ],
    hardPart: "The prediction model and the dashboard didn't work together at first. I restructured the API layer so new data reached the charts correctly.",
    skills: [
      "javascript",
      "react",
      "nodejs",
      "express",
      "mongodb",
      "tailwindcss",
      "postman",
      "git"
    ]
  },
  {
    id: "cloud",
    name: "Multimedia Cloud Platform",
    kind: "Cloud",
    summary: "A full stack app on Microsoft Azure where people can securely upload, store and share media.",
    home: "A full stack app on Microsoft Azure where people can securely upload, store and share media. Logic Apps automate the backend workflows.",
    tags: [
      "Azure",
      "BlobStorage",
      "CosmosDB",
      "LogicApps",
      "CICD"
    ],
    facts: [
      {
        label: "My role",
        value: "Full stack developer"
      },
      {
        label: "Type",
        value: "University project"
      },
      {
        label: "Runs on",
        value: "Microsoft Azure"
      }
    ],
    built: [
      "Azure Blob Storage for the files",
      "Azure Cosmos DB for the data",
      "Azure Logic Apps to automate the back end workflows",
      "A front end in JavaScript and jQuery",
      "A CI/CD pipeline that deploys new versions automatically"
    ],
    skills: [
      "azure",
      "javascript",
      "git"
    ]
  },
  {
    id: "food",
    name: "Food Photo Classifier",
    kind: "AI",
    summary: "A deep learning model that looks at a photo and tells you if it shows a burger, crispy chicken, fries or pizza.",
    home: "Tells you if a photo shows a burger, crispy chicken, fries or pizza. I took it from **39% to 88% accuracy** with transfer learning. I also trained a model to sort waste for recycling.",
    tags: [
      "TensorFlow",
      "Keras",
      "MobileNetV2",
      "ComputerVision"
    ],
    facts: [
      {
        label: "My role",
        value: "Machine learning"
      },
      {
        label: "Type",
        value: "University AI coursework"
      },
      {
        label: "Result",
        value: "39% to 88% accuracy"
      }
    ],
    built: [
      "A first CNN built layer by layer as a baseline",
      "Data augmentation, so the model learns from more varied photos",
      "Transfer learning with MobileNetV2",
      "A second model that sorts waste for recycling"
    ],
    hardPart: "My first model reached only 39% accuracy. Transfer learning took it to 88%.",
    skills: [
      "python",
      "tensorflow",
      "keras",
      "scikitlearn"
    ]
  },
  {
    id: "recipe",
    name: "Recipe App",
    kind: "Full stack",
    summary: "An app for 13,500 recipes, with an Angular front end and a Python API.",
    home: "Search **13,500 recipes** by title or ingredient, save your favourites and write reviews. **21 API endpoints** with login and admin roles.",
    tags: [
      "Angular",
      "Flask",
      "Python",
      "MongoDB"
    ],
    facts: [
      {
        label: "My role",
        value: "Full stack developer"
      },
      {
        label: "Type",
        value: "University project"
      },
      {
        label: "Size",
        value: "13,500 recipes"
      }
    ],
    built: [
      "21 API endpoints, organised with Flask blueprints",
      "Search by title or ingredient, and page through the results",
      "Favourites, and reviews you can add, edit and delete",
      "Admin-only actions protected by role checks"
    ],
    skills: [
      "angular",
      "typescript",
      "python",
      "flask",
      "mongodb",
      "postman",
      "git"
    ]
  },
  {
    id: "elearning",
    name: "E-Learning Platform",
    kind: "Tron Digital",
    summary: "Back end and admin work for Tron Academy, an educational platform, during my placement year.",
    home: "Secure APIs for Tron Academy with login and role-based access, plus an admin dashboard with filtering and analytics.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    facts: [
      {
        label: "My role",
        value: "Full stack developer"
      },
      {
        label: "Where",
        value: "Tron Digital, 2024 to 2025"
      },
      {
        label: "Result",
        value: "Placement passed with Distinction"
      }
    ],
    built: [
      "Secure REST APIs with JWT login",
      "Role-based access, so each person sees only what they should",
      "An admin dashboard with create, edit and delete, filtering and analytics"
    ],
    skills: [
      "react",
      "javascript",
      "nodejs",
      "express",
      "mongodb",
      "tailwindcss",
      "git"
    ]
  },
  {
    id: "chat",
    name: "Real-Time Chat",
    kind: "WebSockets",
    summary: "A chat where messages arrive the moment they are sent.",
    home: "Messages arrive the moment they're sent. I built a separate mock front end to test the hard parts.",
    tags: [
      "React",
      "WebSockets"
    ],
    facts: [
      {
        label: "My role",
        value: "Developer"
      },
      {
        label: "Where",
        value: "Tron Digital"
      },
      {
        label: "Key idea",
        value: "WebSockets"
      }
    ],
    built: [
      "Join a community and see earlier messages load straight away",
      "Send text, images and voice messages",
      "See who is online",
      "Live updates with Socket.IO"
    ],
    hardPart: "Real-time features are hard to test, so I built a separate mock front end just to check the chat.",
    skills: [
      "react",
      "javascript",
      "tailwindcss"
    ]
  },
  {
    id: "llm",
    name: "LLM from Scratch",
    kind: "Learning now",
    summary: "I'm finding out how AI chat models really work, one piece at a time.",
    home: "Finding out how AI chat models work, one piece at a time. First step: turning words into numbers.",
    tags: [
      "Python",
      "PyTorch",
      "AI"
    ],
    facts: [
      {
        label: "My role",
        value: "Learner"
      },
      {
        label: "Type",
        value: "Personal study"
      },
      {
        label: "Status",
        value: "Learning now"
      }
    ],
    built: [
      "A tokenizer built step by step, which turns words into numbers",
      "A comparison with tiktoken, a ready-made tokenizer",
      "A data loader that prepares text for training",
      "Token embeddings in PyTorch"
    ],
    skills: [
      "python"
    ]
  },
  {
    id: "total11",
    name: "Total11",
    kind: "University",
    summary: "A card game where you play against the dealer.",
    home: "A card game where you play against the dealer, with scoring, a leaderboard and game replays.",
    tags: [
      "Java",
      "JUnit"
    ],
    facts: [
      {
        label: "My role",
        value: "Java developer"
      },
      {
        label: "Type",
        value: "Year 2 assignment"
      },
      {
        label: "Language",
        value: "Java"
      }
    ],
    built: [
      "Rounds for the player and the dealer, with scoring",
      "A leaderboard",
      "Game replays saved to text files",
      "A test class that simulates typed input and checks the game's output"
    ],
    skills: [
      "java"
    ]
  },
  {
    id: "shop",
    name: "Online Shop",
    kind: "Full stack",
    summary: "A full MERN shop, from browsing to order history.",
    home: "A full shop with categories, product pages, a wishlist, cart, checkout and order history.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    facts: [
      {
        label: "My role",
        value: "Full stack developer"
      },
      {
        label: "Type",
        value: "Personal project"
      },
      {
        label: "Stack",
        value: "MERN"
      }
    ],
    built: [
      "Sign up with a one-time code sent to confirm the account",
      "Wishlist and cart",
      "Order preview and checkout",
      "Order history in the customer's account"
    ],
    skills: [
      "react",
      "javascript",
      "nodejs",
      "express",
      "mongodb",
      "tailwindcss",
      "git"
    ]
  }
];

export const getProject = (id: string) => projects.find((project) => project.id === id);

export const projectsUsing = (skill: string) =>
  projects.filter((project) => (project.skills as string[]).includes(skill));
