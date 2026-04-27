"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const points = [
  "Turning challenges into opportunities with SAP, Digital, and AI.",
  "Empowering innovation through smart enterprise solutions.",
  "Enabling clarity for smarter decisions.",
];

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => undefined,
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 12000,
  mapBrightness: 1.1,
  baseColor: [0.96, 0.96, 0.96],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: [
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [19.076, 72.8777], size: 0.1 },
    { location: [23.8103, 90.4125], size: 0.05 },
    { location: [30.0444, 31.2357], size: 0.07 },
    { location: [39.9042, 116.4074], size: 0.08 },
    { location: [-23.5505, -46.6333], size: 0.1 },
    { location: [19.4326, -99.1332], size: 0.1 },
    { location: [40.7128, -74.006], size: 0.1 },
    { location: [34.6937, 135.5022], size: 0.05 },
    { location: [41.0082, 28.9784], size: 0.06 },
  ],
};

export default function Featured05() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <Badge variant="label">About Us</Badge>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">Our Vision</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            To create a world where passion and innovation transform every challenge into opportunity - uniting
            technology, collaboration, and human insight to bring clarity for smarter decisions.
          </p>
          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex gap-3 items-start text-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button variant="glass" asChild>
              <a href="#contact" className="inline-flex items-center gap-2">
                Learn More <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-border bg-card/70 shadow-card min-h-[380px]">
          <Globe className="absolute inset-0 scale-125 md:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/50 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const widthRef = useRef(0);
  const phiRef = useRef(0);
  const [rotationOffset, setRotationOffset] = useState(0);

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value === null ? "grab" : "grabbing";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      setRotationOffset(delta / 200);
    }
  };

  const onRender = useCallback(
    (state: Record<string, number>) => {
      if (pointerInteracting.current === null) {
        phiRef.current += 0.005;
      }
      state.phi = phiRef.current + rotationOffset;
      state.width = widthRef.current * 2;
      state.height = widthRef.current * 2;
    },
    [rotationOffset],
  );

  useEffect(() => {
    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth;
      }
    };

    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvasRef.current!, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender,
    });

    setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    });

    return () => {
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [config, onRender]);

  return (
    <div className={cn("absolute inset-0 mx-auto aspect-square w-full max-w-[620px]", className)}>
      <canvas
        className="size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        ref={canvasRef}
        onPointerDown={(e) => updatePointerInteraction(e.clientX - pointerInteractionMovement.current)}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) {
            updateMovement(e.touches[0].clientX);
          }
        }}
      />
    </div>
  );
}
