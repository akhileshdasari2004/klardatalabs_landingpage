import { useState } from "react";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ContactCard } from "@/components/ui/contact-card";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export const ContactSection = () => {
  const [submitting, setSubmitting] = useState(false);
  const { ref, visible } = useReveal<HTMLDivElement>();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message sent! We'll be in touch shortly.");
      (e.target as HTMLFormElement).reset();
    }, 600);
  };

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div
        ref={ref}
        className={cn(
          "container transition-all duration-700",
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        )}
      >
        <ContactCard
          title="Contact Us"
          description="Let's discuss how we can transform your business. We usually respond within 1 business day."
          details={
            <div className="rounded-xl border border-border bg-background/70 p-4 md:p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Our Locations</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { flag: "🇨🇭", location: "Zurich, Switzerland" },
                  { flag: "🇩🇪", location: "Oldenburg, Germany" },
                  { flag: "🇮🇳", location: "Bangalore, India" },
                ].map((item) => (
                  <div key={item.location} className="rounded-lg border border-border bg-card px-3 py-2.5">
                    <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <span aria-hidden>{item.flag}</span>
                      KlarDataLabs
                    </p>
                    <p className="text-xs text-muted-foreground">{item.location}</p>
                  </div>
                ))}
              </div>
            </div>
          }
          contactInfo={[
            { icon: MailIcon, label: "Email", value: "contact@mail.klardatalabs.com" },
            { icon: PhoneIcon, label: "Phone", value: "+41 44 000 0000" },
            { icon: MapPinIcon, label: "Address", value: "Zurich, Switzerland", className: "col-span-2" },
          ]}
        >
          <form onSubmit={onSubmit} className="w-full space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" required className="bg-background border-border focus-visible:ring-primary" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" required className="bg-background border-border focus-visible:ring-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required className="bg-background border-border focus-visible:ring-primary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" required className="bg-background border-border focus-visible:ring-primary" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" rows={5} required className="bg-background border-border focus-visible:ring-primary" />
            </div>
            <Button type="submit" variant="coral" size="lg" disabled={submitting} className="w-full">
              {submitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </ContactCard>
      </div>
    </section>
  );
};
