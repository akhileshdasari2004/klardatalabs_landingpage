import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { label: "What We Do", href: "#services" },
  { label: "Solutions", href: "#approach" },
  { label: "Blogs", href: "#blog" },
  { label: "About Us", href: "#about" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container flex items-center justify-between h-16">
        <a href="#home" className="group leading-none">
          <div className="flex items-end gap-1">
            <span className="text-foreground font-bold tracking-tight text-2xl md:text-[1.7rem]">KlarDataLabs</span>
            <span className="mb-1.5 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
          </div>
          <p className="mt-1 text-[10px] md:text-[11px] text-muted-foreground">Clarity for smarter decisions</p>
        </a>

        <div className="hidden xl:flex items-center gap-1 text-sm">
          {links.map((l, i) => (
            <div key={l.href} className="flex items-center gap-2">
              <a href={l.href} className="whitespace-nowrap text-muted-foreground hover:text-foreground transition-smooth px-2 py-1">
                {l.label}
              </a>
              {i < links.length - 1 && <span className="text-muted-foreground/40">·</span>}
            </div>
          ))}
        </div>

        <div className="hidden xl:flex items-center gap-3">
          <Button variant="outline-glow" size="sm" asChild>
            <a href="#contact">Sign In</a>
          </Button>
          <Button variant="coral" size="sm" asChild>
            <a href="#contact" className="flex items-center gap-1">
              Free Consultation <ArrowUpRight className="w-4 h-4" />
            </a>
          </Button>
        </div>

        <button className="xl:hidden text-foreground" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="xl:hidden border-t border-border bg-background/95 backdrop-blur">
          <div className="container py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground py-2">
                {l.label}
              </a>
            ))}
            <Button variant="outline-glow" size="sm" asChild>
              <a href="#contact">Sign In</a>
            </Button>
            <Button variant="coral" size="sm" asChild>
              <a href="#contact">Free Consultation</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
