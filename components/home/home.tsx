"use client";

import { useSite } from "@/components/site-provider";
import HackerHome from "@/components/hacker/hacker-home";
import Hero from "./hero";
import About from "./about";
import Projects from "./projects";
import SearchDemo from "./search-demo";
import SkillBox from "./skill-box";
import HouseCard from "./house-card";
import DarkSide from "./dark-side";
import Contact from "./contact";

/** Lights on: the cute site. Lights off: hacker mode. */
export default function Home() {
  const { dark } = useSite();
  if (dark) return <HackerHome />;
  return (
    <>
      <Hero />
      <main>
        <About />
        <Projects />
        {/* <SearchDemo /> */}
        <SkillBox />
        <HouseCard />
        <DarkSide />
        <Contact />
      </main>
    </>
  );
}
