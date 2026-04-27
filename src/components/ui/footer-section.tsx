'use client';

import React from 'react';
import type { ComponentProps, ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FacebookIcon, FrameIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from 'lucide-react';

interface FooterLink {
  title: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface FooterSection {
  label: string;
  links: FooterLink[];
}

const footerLinks: FooterSection[] = [
  {
    label: 'Product',
    links: [
      { title: 'Features', href: '#services' },
      { title: 'Pricing', href: '#contact' },
      { title: 'Testimonials', href: '#blog' },
      { title: 'Integration', href: '#approach' },
    ],
  },
  {
    label: 'Company',
    links: [
      { title: 'FAQs', href: '#contact' },
      { title: 'About Us', href: '#about' },
      { title: 'Privacy Policy', href: '#' },
      { title: 'Terms of Services', href: '#' },
    ],
  },
  {
    label: 'Resources',
    links: [
      { title: 'Blog', href: '#blog' },
      { title: 'Changelog', href: '#' },
      { title: 'Brand', href: '#' },
      { title: 'Help', href: '#contact' },
    ],
  },
  {
    label: 'Social Links',
    links: [
      { title: 'Facebook', href: '#', icon: FacebookIcon },
      { title: 'Instagram', href: '#', icon: InstagramIcon },
      { title: 'Youtube', href: '#', icon: YoutubeIcon },
      { title: 'LinkedIn', href: '#', icon: LinkedinIcon },
    ],
  },
];

export function FooterSectionComponent() {
  return (
    <footer className="relative w-full border-t border-border bg-secondary px-6 py-12 lg:py-16">
      <div className="bg-foreground/20 absolute top-0 right-1/2 left-1/2 h-px w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full blur" />

      <div className="container grid w-full gap-8 xl:grid-cols-3 xl:gap-8">
        <AnimatedContainer className="space-y-4">
          <div className="leading-none">
            <div className="flex items-end gap-1">
              <span className="text-foreground font-bold tracking-tight text-2xl">KlarDataLabs</span>
              <span className="mb-1.5 inline-block h-2.5 w-2.5 rounded-full bg-red-500" />
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">Clarity for smarter decisions</p>
          </div>
          <FrameIcon className="size-6 text-primary" />
          <p className="text-muted-foreground text-sm">© {new Date().getFullYear()} KlarDataLabs. All rights reserved.</p>
        </AnimatedContainer>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4 xl:col-span-2 xl:mt-0">
          {footerLinks.map((section, index) => (
            <AnimatedContainer key={section.label} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h3 className="text-xs uppercase tracking-wider text-foreground/80">{section.label}</h3>
                <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
                  {section.links.map((link) => (
                    <li key={link.title}>
                      <a href={link.href} className="hover:text-foreground inline-flex items-center transition-all duration-300">
                        {link.icon && <link.icon className="me-1 size-4" />}
                        {link.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </footer>
  );
}

type ViewAnimationProps = {
  delay?: number;
  className?: ComponentProps<typeof motion.div>['className'];
  children: ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
      whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
