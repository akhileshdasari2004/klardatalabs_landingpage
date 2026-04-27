"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const cardContents = [
  {
    title: "Beautiful Components",
    description:
      "Ruixen UI provides stunning, ready-made components built with consistent design and performance in mind.",
  },
  {
    title: "Developer Friendly",
    description:
      "Simple APIs and excellent documentation make it easy to integrate and customize Ruixen UI in your apps.",
  },
  {
    title: "Flexible Layouts",
    description:
      "Design dynamic, responsive layouts using composable grid utilities that scale across every device.",
  },
  {
    title: "Dark Mode Support",
    description:
      "Every component is thoughtfully designed to work seamlessly in both light and dark themes.",
  },
  {
    title: "Fast & Lightweight",
    description:
      "Built for speed and performance, Ruixen UI ensures quick load times without sacrificing quality.",
  },
];

const PlusCard = ({
  className = "",
  title,
  description,
}: {
  className?: string;
  title: string;
  description: string;
}) => {
  return (
    <a
      href="https://ruixen.com/?utm_source=21stdev&utm_medium=button&utm_campaign=ruixen_bento_cards"
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group relative border border-dashed border-border rounded-2xl p-6 bg-card min-h-[180px]",
        "flex flex-col justify-between transition-smooth hover:shadow-card hover:border-primary/40",
        className,
      )}
    >
      <CornerPlusIcons />
      <div className="relative z-10 space-y-2">
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <ArrowUpRight className="relative z-10 h-4 w-4 text-primary opacity-0 transition group-hover:opacity-100" />
    </a>
  );
};

const CornerPlusIcons = () => (
  <>
    <PlusIcon className="-top-3 -left-3" />
    <PlusIcon className="-top-3 -right-3" />
    <PlusIcon className="-bottom-3 -left-3" />
    <PlusIcon className="-bottom-3 -right-3" />
  </>
);

const PlusIcon = ({ className }: { className?: string }) => (
  <Plus className={cn("absolute h-5 w-5 text-primary/80", className)} strokeWidth={1.5} />
);

const visionImage =
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80";

export default function RuixenBentoCards() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container">
        <div className="grid lg:grid-cols-5 gap-8 items-start">
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 auto-rows-auto gap-4">
            <PlusCard {...cardContents[0]} className="sm:col-span-2" />
            <PlusCard {...cardContents[1]} />
            <PlusCard {...cardContents[2]} />
            <PlusCard {...cardContents[3]} />
            <PlusCard {...cardContents[4]} />
          </div>

          <div className="lg:col-span-2">
            <Badge variant="label">Our Approach</Badge>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Built for performance. Designed for flexibility.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Ruixen UI gives you the tools to build beautiful, high-performing websites with lightning
              speed. Each component is thoughtfully designed to be flexible, reusable, and accessible.
            </p>
            <div className="mt-6 rounded-2xl overflow-hidden border border-border shadow-card">
              <img
                src={visionImage}
                alt="Abstract technology network"
                loading="lazy"
                className="h-56 w-full object-cover"
              />
            </div>
            <div className="mt-6">
              <Button variant="glass" asChild>
                <a href="#contact">Learn More</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
