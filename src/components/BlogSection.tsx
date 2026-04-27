import FeaturesSection from "@/components/ui/features";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const posts = [
  {
    id: 1,
    image: "https://www.klardatalabs.com/images/KlarDataLabs-Automated%20Preliminary%20Accident%20Cost%20Estimation.png",
    tag: "Automation",
    title: "Automated Preliminary Accident Cost Estimation",
    date: "Dec 17, 2025",
    excerpt: "Claims processing is slowed by fragmented manual intake. We built an AI system reducing adjuster handling time from 60–80 minutes to near-instant automated assessment.",
    link: "https://www.linkedin.com/pulse/automated-preliminary-accident-cost-estimation-klardatalabs-t4vse",
  },
  {
    id: 2,
    image: "https://www.klardatalabs.com/images/image2demo2.png",
    tag: "Automation",
    title: "Reinventing Talent Acquisition with AI-Augmented Architecture",
    date: "Nov 26, 2025",
    excerpt: "Traditional ATS systems depend on keyword matching and introduce bias. We built a fully event-driven AI-augmented recruitment platform operating 24/7 with zero manual intervention.",
    link: "https://www.linkedin.com/pulse/reinventing-talent-acquisition-event-driven-ai-augmented-etgif",
  },
  {
    id: 3,
    image: "https://www.klardatalabs.com/images/blog2.png",
    tag: "AI",
    title: "Building an AI-Powered Policy Assistant: From MVP to Scalable Solution",
    date: "Nov 16, 2025",
    excerpt: "Most organizations struggle with scattered policy documents. Our RAG-based policy assistant lets users query documents conversationally with answers grounded in source material.",
    link: "https://www.linkedin.com/pulse/building-ai-powered-policy-assistant-from-mvp-scalable-solution-vhosf",
  },
];

export const BlogSection = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="blog" className="py-24 bg-background">
      <div ref={ref} className={cn("container transition-all duration-700", visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6")}>
        <FeaturesSection posts={posts} />
      </div>
    </section>
  );
};
