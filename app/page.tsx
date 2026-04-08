import { SectionJumpTabs } from "@/components/home/SectionJumpTabs";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <SectionJumpTabs />
      <Work />
      <About />
      <Contact />
    </main>
  );
}
