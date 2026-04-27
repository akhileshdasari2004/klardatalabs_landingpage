"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TabKey = "sap" | "digital" | "ai";

type ServiceContent = {
  label: string;
  title: string;
  desc: string;
  bullets: string[];
};

const tabs: { key: TabKey; label: string }[] = [
  { key: "sap", label: "SAP Services" },
  { key: "digital", label: "Digital Services" },
  { key: "ai", label: "AI Services" },
];

const content: Record<TabKey, ServiceContent> = {
  sap: {
    label: "SAP",
    title: "Easily modernize your enterprise core with SAP.",
    desc: "We offer comprehensive SAP, SAP BTP, and Integration consulting, implementation, and support services to help enterprises accelerate digital transformation.",
    bullets: ["End-to-end SAP BTP consulting", "SAP Integration Suite implementation", "Ongoing support & optimization"],
  },
  digital: {
    label: "Digital",
    title: "Automate workflows across your entire enterprise.",
    desc: "We help enterprises modernize operations with ServiceNow — delivering workflow automation and enhanced service delivery across CSM, ITSM, App Engine, and Now Assist.",
    bullets: ["ITSM & CSM implementation", "App Engine custom development", "Now Assist AI integration"],
  },
  ai: {
    label: "AI",
    title: "Unlock the power of intelligence in your business.",
    desc: "We help businesses harness AI Strategy, Predictive & GenAI, Data Engineering & Model Training, turning data into smarter decisions.",
    bullets: ["Agentic AI strategy & design", "RAG & GenAI implementation", "Data engineering & model training"],
  },
};

const order: TabKey[] = ["sap", "digital", "ai"];

const NodeBox = ({
  x,
  y,
  w = 116,
  h = 44,
  label,
  accent = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  accent?: boolean;
}) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="8"
      fill="hsl(var(--card))"
      stroke={accent ? "hsl(var(--coral))" : "hsl(var(--primary)/0.45)"}
      strokeWidth="1.2"
    />
    <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fill="hsl(var(--foreground))" fontSize="12" fontFamily="JetBrains Mono">
      {label}
    </text>
  </g>
);

const Arrow = ({ d }: { d: string }) => (
  <path d={d} stroke="hsl(var(--primary)/0.45)" strokeWidth="1.5" fill="none" markerEnd="url(#serviceArrow)" strokeDasharray="4 4" className="animate-flow-dash" />
);

const SapDiagram = () => (
  <svg viewBox="0 0 500 320" className="w-full h-auto">
    <defs>
      <marker id="serviceArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="hsl(var(--coral))" />
      </marker>
    </defs>
    <NodeBox x={20} y={50} label="ERP" />
    <NodeBox x={20} y={220} label="S/4HANA" />
    <NodeBox x={195} y={135} label="BTP Layer" accent />
    <NodeBox x={370} y={135} label="Integration" w={120} />
    <Arrow d="M130 72 C 170 72 170 150 195 157" />
    <Arrow d="M130 242 C 170 242 170 165 195 165" />
    <Arrow d="M305 157 L 370 157" />
  </svg>
);

const DigitalDiagram = () => (
  <svg viewBox="0 0 500 320" className="w-full h-auto">
    <defs>
      <marker id="serviceArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="hsl(var(--coral))" />
      </marker>
    </defs>
    <NodeBox x={20} y={50} label="ITSM" />
    <NodeBox x={20} y={220} label="CSM" />
    <NodeBox x={195} y={135} label="App Engine" accent />
    <NodeBox x={370} y={50} label="Now Assist" />
    <NodeBox x={370} y={220} label="Resolution" />
    <Arrow d="M130 72 C 170 90 175 140 195 155" />
    <Arrow d="M130 242 C 170 220 175 175 195 165" />
    <Arrow d="M305 150 C 340 120 350 90 370 75" />
    <Arrow d="M305 170 C 340 200 350 220 370 240" />
  </svg>
);

const AiDiagram = () => (
  <svg viewBox="0 0 500 320" className="w-full h-auto">
    <defs>
      <marker id="serviceArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0,0 L10,5 L0,10 z" fill="hsl(var(--coral))" />
      </marker>
    </defs>
    <NodeBox x={20} y={135} label="Raw Data" />
    <NodeBox x={150} y={50} label="Model Training" w={130} />
    <NodeBox x={150} y={220} label="GenAI Layer" w={130} accent />
    <NodeBox x={350} y={135} label="Predictions" w={130} />
    <Arrow d="M130 152 C 145 100 150 90 150 75" />
    <Arrow d="M130 162 C 145 220 150 230 150 240" />
    <Arrow d="M280 75 C 320 90 335 130 350 150" />
    <Arrow d="M280 240 C 320 220 335 175 350 165" />
  </svg>
);

const diagrams: Record<TabKey, JSX.Element> = {
  sap: <SapDiagram />,
  digital: <DigitalDiagram />,
  ai: <AiDiagram />,
};

export function DesignTestimonial() {
  const [active, setActive] = useState<TabKey>("sap");
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { damping: 25, stiffness: 200 });
  const y = useSpring(mouseY, { damping: 25, stiffness: 200 });
  const numberX = useTransform(x, [-300, 300], [-18, 18]);
  const numberY = useTransform(y, [-300, 300], [-8, 8]);

  const activeIndex = order.indexOf(active);
  const current = content[active];

  const goNext = () => setActive(order[(activeIndex + 1) % order.length]);
  const goPrev = () => setActive(order[(activeIndex - 1 + order.length) % order.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative rounded-3xl border border-border bg-card/40 p-5 md:p-10 overflow-hidden min-h-[620px] lg:min-h-[700px]"
      onMouseMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        mouseX.set(e.clientX - (rect.left + rect.width / 2));
        mouseY.set(e.clientY - (rect.top + rect.height / 2));
      }}
    >
      <motion.div
        className="absolute -left-2 md:left-2 top-1/2 -translate-y-1/2 text-[15rem] md:text-[22rem] lg:text-[24rem] font-bold text-coral/20 pointer-events-none select-none leading-none tracking-tighter"
        style={{ x: numberX, y: numberY }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={active}
            initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.06, filter: "blur(8px)" }}
            transition={{ duration: 0.45 }}
            className="block"
          >
            {String(activeIndex + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <div className="flex flex-col lg:flex-row relative">
        <div className="hidden lg:flex flex-col items-center justify-center pr-8 border-r border-border">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground [writing-mode:vertical-rl]">
            Services
          </span>
          <div className="relative h-28 w-px bg-border mt-6">
            <motion.div
              className="absolute top-0 left-0 w-full bg-coral origin-top"
              animate={{ height: `${((activeIndex + 1) / order.length) * 100}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>
        </div>

        <div className="flex-1 lg:pl-8">
          <div className="flex justify-center lg:justify-start mb-7">
            <div className="inline-flex p-1 rounded-full bg-secondary border border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-smooth",
                    active === tab.key ? "bg-gradient-accent text-primary-foreground shadow-glow" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-stretch">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 18 }}
                transition={{ duration: 0.35 }}
                className="lg:col-span-3 bg-muted rounded-2xl border border-border p-5 md:p-8"
              >
                {diagrams[active]}
              </motion.div>
            </AnimatePresence>

            <div className="lg:col-span-2 flex flex-col justify-center pr-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground border border-border rounded-full px-3 py-1 mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-coral" />
                    {current.label}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">{current.title}</h3>
                  <p className="mt-4 text-muted-foreground">{current.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {current.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 text-foreground">
                        <CheckCircle2 className="h-4 w-4 text-coral mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between gap-4">
                <Button variant="coral" asChild>
                  <a href="#contact" className="inline-flex items-center gap-2">
                    Learn More <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={goPrev}
                    className="h-10 w-10 rounded-full border border-border bg-background/70 hover:bg-secondary transition-colors inline-flex items-center justify-center"
                    aria-label="Previous service"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={goNext}
                    className="h-10 w-10 rounded-full border border-border bg-background/70 hover:bg-secondary transition-colors inline-flex items-center justify-center"
                    aria-label="Next service"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
