import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import aboutImg from "@/assets/about-tech.jpg";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

const points = [
  "Turning challenges into opportunities with SAP, Digital, and AI.",
  "Empowering innovation through smart enterprise solutions.",
  "Enabling clarity for smarter decisions.",
];

export const AboutSection = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="py-24 bg-secondary">
      <div ref={ref} className={cn("container grid lg:grid-cols-2 gap-12 items-center transition-all duration-700", visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6")}>
        <div>
          <Badge variant="label">About Us</Badge>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">Our Vision</h2>
          <p className="mt-5 text-muted-foreground text-lg">
            To create a world where passion and innovation transform every challenge into opportunity — uniting technology, collaboration, and human insight to bring clarity for smarter decisions.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3 items-start text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button variant="glass" asChild>
              <a href="#contact">Learn More</a>
            </Button>
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden border border-border shadow-card">
          <img src={aboutImg} alt="Abstract tech visualization" loading="lazy" width={1024} height={1024} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
};
