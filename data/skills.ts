export const skills = [
  {
    id: "javascript",
    name: "JavaScript",
    group: "Front end",
    intro: "My main language. I use it on both sides of an app, in the browser and on the server.",
    uses: [
      "Modern JavaScript (ES6+) in React and Node.js",
      "API calls, forms, charts and live updates",
      "The front end of my Azure app, with jQuery"
    ]
  },
  {
    id: "typescript",
    name: "TypeScript",
    group: "Front end",
    intro: "I use TypeScript when a project gets bigger, because types catch mistakes early.",
    uses: [
      "The front end of my Recipe App in Angular",
      "Front end and back end of the AI marketing platform"
    ]
  },
  {
    id: "react",
    name: "React",
    group: "Front end",
    intro: "The tool I reach for first when I build a front end.",
    uses: [
      "Reusable components, context and custom hooks",
      "Page routing and protected pages",
      "Dashboards and charts"
    ]
  },
  {
    id: "angular",
    name: "Angular",
    group: "Front end",
    intro: "I built the front end of my Recipe App with Angular and TypeScript.",
    uses: [
      "Components, services and routing",
      "Unit tests with Jasmine and Karma"
    ]
  },
  {
    id: "nextjs",
    name: "Next.js",
    group: "Front end",
    intro: "I taught myself Next.js to build the AI marketing platform.",
    uses: [
      "React front end for the platform",
      "Connected to a NestJS back end"
    ]
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    group: "Front end",
    intro: "How I style most of my React projects.",
    uses: [
      "Layouts that work on phones and computers",
      "Admin dashboards, shops and client websites"
    ]
  },
  {
    id: "nodejs",
    name: "Node.js",
    group: "Back end",
    intro: "What my MERN back ends run on.",
    uses: [
      "REST APIs for my dissertation, the shop and Tron Academy",
      "Login, hashed passwords and role checks"
    ]
  },
  {
    id: "express",
    name: "Express",
    group: "Back end",
    intro: "The framework behind my Node.js APIs.",
    uses: [
      "19 endpoints in the Carbon Emission Tracker",
      "Middleware for login, validation and error handling",
      "Separate routers and controllers"
    ]
  },
  {
    id: "nestjs",
    name: "NestJS",
    group: "Back end",
    intro: "I taught myself NestJS for the AI marketing platform.",
    uses: [
      "A structured back end in TypeScript",
      "Modules, controllers and services"
    ]
  },
  {
    id: "flask",
    name: "Flask",
    group: "Back end",
    intro: "The Python framework behind my Recipe App API.",
    uses: [
      "21 endpoints organised with blueprints",
      "JWT login and admin-only routes"
    ]
  },
  {
    id: "python",
    name: "Python",
    group: "Back end",
    intro: "I use Python for APIs and for all my machine learning work.",
    uses: [
      "Flask API for the Recipe App",
      "Neural networks, CNNs and decision trees",
      "Data work with NumPy and Pandas"
    ]
  },
  {
    id: "java",
    name: "Java",
    group: "Back end",
    intro: "I learned object-oriented programming with Java at university.",
    uses: [
      "Total11, a card game with a leaderboard and replays",
      "Tests that check the game's output"
    ]
  },
  {
    id: "mongodb",
    name: "MongoDB",
    group: "Data and AI",
    intro: "The database I have used most.",
    uses: [
      "Data models with Mongoose",
      "Aggregation for totals, history and top lists",
      "13,500 recipes in my Recipe App"
    ]
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    group: "Data and AI",
    intro: "The database for the AI marketing platform.",
    uses: [
      "Database design with Prisma"
    ]
  },
  {
    id: "mysql",
    name: "MySQL",
    group: "Data and AI",
    intro: "I know relational databases and how to query them with SQL.",
    uses: [
      "Tables, relationships and SQL queries"
    ]
  },
  {
    id: "tensorflow",
    name: "TensorFlow",
    group: "Data and AI",
    intro: "I trained my image classifiers with TensorFlow.",
    uses: [
      "CNNs for food photos and waste sorting",
      "Transfer learning with MobileNetV2"
    ]
  },
  {
    id: "keras",
    name: "Keras",
    group: "Data and AI",
    intro: "How I build neural networks, layer by layer.",
    uses: [
      "Dense and convolutional networks",
      "Data augmentation to reduce overfitting"
    ]
  },
  {
    id: "scikitlearn",
    name: "scikit-learn",
    group: "Data and AI",
    intro: "My toolkit for classic machine learning.",
    uses: [
      "Decision trees and neural networks",
      "Linear regression and clustering",
      "Checking how accurate a model really is"
    ]
  },
  {
    id: "azure",
    name: "Azure",
    group: "Cloud and tools",
    intro: "I built and deployed a full stack cloud app on Microsoft Azure.",
    uses: [
      "Blob Storage, Cosmos DB and Logic Apps",
      "CI/CD for automatic deployment"
    ]
  },
  {
    id: "docker",
    name: "Docker",
    group: "Cloud and tools",
    intro: "I use Docker to run an app the same way on any machine.",
    uses: [
      "Packaging apps in containers"
    ]
  },
  {
    id: "git",
    name: "Git",
    group: "Cloud and tools",
    intro: "I track every project with Git.",
    uses: [
      "Branches, reviews and regular commits",
      "Teamwork at Tron Digital and on the AI marketing platform"
    ]
  },
  {
    id: "postman",
    name: "Postman",
    group: "Cloud and tools",
    intro: "How I test my APIs before the front end uses them.",
    uses: [
      "Tested the Recipe App and Carbon Emission Tracker APIs"
    ]
  },
  {
    id: "wireshark",
    name: "Wireshark",
    group: "Cloud and tools",
    intro: "I used Wireshark to look inside real network traffic.",
    uses: [
      "HTTP, DNS, Wi-Fi, 4G and 5G"
    ]
  },
  {
    id: "kalilinux",
    name: "Kali Linux",
    group: "Cloud and tools",
    intro: "I'm exploring networks and security with Kali Linux.",
    uses: [
      "An interest I'm still learning"
    ]
  }
] as const satisfies readonly {
  id: string;
  name: string;
  group: string;
  intro: string;
  uses: readonly string[];
}[];

export type Skill = (typeof skills)[number];
export type SkillId = Skill["id"];

export const skillGroups = [...new Set(skills.map((skill) => skill.group))];

export const getSkill = (id: string): Skill | undefined => skills.find((skill) => skill.id === id);
