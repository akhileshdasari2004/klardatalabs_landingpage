import {
  Blocks,
  Bot,
  BrainCircuit,
  CloudCog,
  DatabaseZap,
  GitBranch,
  Network,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { FloatingIconsHero, type FloatingIconsHeroProps } from "@/components/ui/floating-icons-hero-section";

const heroIcons: FloatingIconsHeroProps["icons"] = [
  { id: 1, icon: Blocks, className: "top-[12%] left-[8%]" },
  { id: 2, icon: CloudCog, className: "top-[14%] right-[10%]" },
  { id: 3, icon: Workflow, className: "top-[35%] left-[4%]" },
  { id: 4, icon: Bot, className: "top-[30%] right-[5%]" },
  { id: 5, icon: DatabaseZap, className: "top-[62%] left-[10%]" },
  { id: 6, icon: BrainCircuit, className: "top-[62%] right-[10%]" },
  { id: 7, icon: Network, className: "bottom-[8%] left-[22%]" },
  { id: 8, icon: ShieldCheck, className: "bottom-[10%] right-[24%]" },
  { id: 9, icon: GitBranch, className: "top-[8%] left-[40%]" },
  { id: 10, icon: Sparkles, className: "top-[8%] right-[40%]" },
];

export const HeroSection = () => {
  return (
    <FloatingIconsHero
      id="home"
      title="Solving customer challenges through technology & innovation"
      subtitle="We turn business challenges into innovation through SAP, Digital, and AI expertise that simplifies operations and drives growth."
      ctaText="Get Started"
      ctaHref="#contact"
      icons={heroIcons}
    />
  );
};
