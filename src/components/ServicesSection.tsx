import { DesignTestimonial } from "@/components/ui/design-testimonial";
import { Badge } from "@/components/ui/badge";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export const ServicesSection = () => {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="py-24 bg-background">
      <div ref={ref} className={cn("container transition-all duration-700", visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6")}>
        <div className="text-center max-w-2xl mx-auto">
          <Badge variant="label">Our Services</Badge>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">Meet Our Capabilities</h2>
          <p className="mt-4 text-muted-foreground">
            Delivering end-to-end solutions across SAP, Digital, and AI to drive innovation and business transformation.
          </p>
        </div>

        <div className="mt-12">
          <DesignTestimonial />
        </div>
      </div>
    </section>
  );
};
