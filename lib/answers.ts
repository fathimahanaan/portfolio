import { projects, projectsUsing, type Project } from "@/data/projects";
import { skills, type Skill } from "@/data/skills";

export type Action = { label: string; href?: string; ask?: string };
export type Answer = { text: string; actions: Action[] };

export const contactAction: Action = { label: "How to contact her", href: "/#contact" };
export const starters: Action[] = [
  { label: "What are her skills?", ask: "What are her skills?" },
  { label: "Show me her projects", ask: "Show me her projects" },
  { label: "Tell me about her dissertation", ask: "Tell me about her dissertation" },
  { label: "Is she available for work?", ask: "Is she available for work?" },
  contactAction,
];

const aboutProject: Record<string, { words: string[]; text: string }> = {
  hea: { words: ["hea", "boutique", "pink bubbles"], text: "Hea by Pink Bubbles is a live website for a real fashion boutique. Hanaan built the front end and put it online." },
  konikkara: { words: ["konikkara", "jewellery", "jewelry", "jewel", "gold", "dubai", "uae"], text: "Konikkara Jewellery UAE is a live website for a Kerala jewellery company in Dubai. Hanaan built it in React for a Tron Digital client, with a contact form that sends messages straight to WhatsApp." },
  marketing: { words: ["marketing", "saas"], text: "It is a platform that helps small business owners manage their marketing with AI. Hanaan works on the front end, back end, database and AI connections. It is still in development." },
  carbon: { words: ["carbon", "dissertation", "emission", "emissions", "final year", "research"], text: "Her final-year research dissertation, built with the MERN stack. It works out your carbon footprint from travel, food and energy, then predicts the next 7 days with linear regression." },
  cloud: { words: ["cloud platform", "multimedia"], text: "A full stack app on Microsoft Azure where people can upload, store and share media securely." },
  food: { words: ["food photo", "classifier", "burger"], text: "An AI model that tells you if a photo shows a burger, crispy chicken, fries or pizza. She took it from 39% to 88% accuracy with transfer learning." },
  recipe: { words: ["recipe", "recipes"], text: "An app for searching, saving and reviewing 13,500 recipes. Hanaan built it with Angular, Flask and MongoDB." },
  elearning: { words: ["e-learning", "elearning", "tron academy"], text: "Secure APIs and an admin dashboard for Tron Academy, built during her placement year at Tron Digital." },
  chat: { words: ["real-time", "realtime", "websocket", "websockets"], text: "A chat where messages arrive the moment they are sent, with text, images and voice messages." },
  llm: { words: ["llm", "llms", "tokenizer"], text: "Hanaan is learning how AI chat models work, starting with turning words into numbers." },
  total11: { words: ["total11", "card game"], text: "A Java card game against the dealer, with scoring, a leaderboard and replays." },
  shop: { words: ["shop", "e-commerce", "ecommerce"], text: "A full MERN shop with product pages, a wishlist, cart, checkout and order history." },
};

type Topic = { words: string[]; answer: Answer };
const topics: Topic[] = [
  {
    words: ["hire", "hiring", "job", "jobs", "available", "availability", "freelance", "work with", "vacancy", "role", "opportunity", "price", "cost"],
    answer: { text: "Hanaan is busy building at the moment, but she does take on work, depending on how complex the project is. Please email her a few details about it.", actions: [contactAction] },
  },
  {
    words: ["contact", "email", "message", "reach", "talk", "linkedin", "call", "phone"],
    answer: { text: 'The best way is email. Her address is in the "Get in touch" part of this website.', actions: [contactAction] },
  },
  {
    words: ["skill", "skills", "stack", "technologies", "languages", "tools", "know"],
    answer: {
      text: "Hanaan works with React, Angular and Next.js on the front end, Node.js, Express, NestJS and Flask on the back end, plus MongoDB, PostgreSQL, Azure and Python for machine learning.",
      actions: [{ label: "All her skills", href: "/skills/" }],
    },
  },
  {
    words: ["website made", "this website", "this site"],
    answer: { text: "This website is built with Next.js, React, TypeScript and Tailwind CSS.", actions: [{ label: "Next.js page", href: "/skills/nextjs/" }] },
  },
  {
    words: ["project", "projects", "built", "build", "builds", "portfolio", "work"],
    answer: {
      text: "She has twelve projects here, including live websites for a boutique and a jewellery company, an AI marketing platform and her dissertation, a carbon emission tracker with prediction.",
      actions: [{ label: "All her projects", href: "/projects/" }, { label: "Her dissertation", href: "/projects/#carbon" }],
    },
  },
  {
    words: ["study", "studied", "degree", "university", "education", "graduate", "grade"],
    answer: {
      text: "Hanaan has a First Class BSc (Hons) in Computing Science from Ulster University (2022 to 2026), with a Distinction in Professional Practice for her placement year.",
      actions: [{ label: "Her dissertation", href: "/projects/#carbon" }],
    },
  },
  {
    words: ["experience", "worked", "tron", "company", "placement"],
    answer: {
      text: "She worked as a Full Stack Software Developer at Tron Digital in Kerala from 2024 to 2025, with React, Node.js, Express and MongoDB. Since 2026 she has been building an AI digital marketing platform.",
      actions: [{ label: "E-Learning Platform", href: "/projects/#elearning" }],
    },
  },
  {
    words: ["ai", "machine learning", "deep learning", "ml"],
    answer: {
      text: "Hanaan trained a food photo classifier from 39% to 88% accuracy, used linear regression in her dissertation, and is learning how LLMs work. She is still growing her AI experience.",
      actions: [{ label: "Food Photo Classifier", href: "/projects/#food" }, { label: "LLM from Scratch", href: "/projects/#llm" }],
    },
  },
  {
    words: ["hobby", "hobbies", "free time", "fun", "interests", "likes"],
    answer: { text: "She enjoys gaming, building apps, cooking, styling, skateboarding and travelling.", actions: [] },
  },
  {
    words: ["who", "about", "hanaan", "yourself"],
    answer: {
      text: "Fathima Hanaan is a developer and AI engineer with a Computing Science degree from Ulster University. She builds SaaS products, web apps and e-learning platforms.",
      actions: [{ label: "Her projects", href: "/projects/" }, { label: "Her skills", href: "/skills/" }],
    },
  },
  {
    words: ["hi", "hello", "hey", "salam", "good morning", "good evening"],
    answer: { text: "Hello! What would you like to know about Hanaan?", actions: starters.slice(0, 3) },
  },
  {
    words: ["thanks", "thank you", "thx"],
    answer: { text: "You're welcome! You can email Hanaan any time.", actions: [contactAction] },
  },
];

const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const has = (question: string, word: string) =>
  new RegExp(`(^|[^a-z0-9])${escape(word.toLowerCase())}($|[^a-z0-9])`).test(question);

const projectPage = (p: Project): Action => (p.link ? { label: `Visit ${p.name}`, href: p.link.href } : { label: p.name, href: `/projects/#${p.id}` });
const skillPage = (s: Skill): Action => ({ label: `${s.name} page`, href: `/skills/${s.id}/` });

/** Finds the best ready answer. There is no AI here and nothing leaves the visitor's browser. */
export function findAnswer(raw: string): Answer {
  const question = raw.toLowerCase();
  const foundProjects = projects.filter((p) => has(question, p.name) || aboutProject[p.id]?.words.some((w) => has(question, w)));
  const foundSkills = skills.filter((s) => has(question, s.name) || has(question, s.id));
  const pages = [...foundProjects.slice(0, 2).map(projectPage), ...foundSkills.slice(0, 2).map(skillPage)];

  if (foundProjects.length) return { text: aboutProject[foundProjects[0].id].text, actions: pages };

  if (foundSkills.length) {
    const skill = foundSkills[0];
    const used = projectsUsing(skill.id).slice(0, 3).map((p) => p.name);
    return { text: `Yes, Hanaan works with ${skill.name}.${used.length ? ` She used it in ${used.join(", ")}.` : ""}`, actions: pages };
  }

  return (
    topics.find((topic) => topic.words.some((word) => has(question, word)))?.answer ?? {
      text: "I'm not sure about that one. Hanaan can answer it herself if you email her.",
      actions: [contactAction, ...starters.slice(0, 2)],
    }
  );
}
