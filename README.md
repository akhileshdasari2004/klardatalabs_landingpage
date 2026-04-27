# KlarDataLabs Landing Page

A modern, responsive marketing site for KlarDataLabs built with React, TypeScript, Tailwind CSS, and shadcn/ui.

## Overview

This project is a multi-section company landing page focused on enterprise services across SAP, Digital, and AI domains.  
It includes animated service storytelling, a benefits section, latest insights, and a full contact experience.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Radix UI primitives
- Lucide React icons

## Key Sections

- **Hero**: Branded intro with strong value proposition
- **Meet Our Capabilities**: Interactive tabbed service module (SAP / Digital / AI) with motion transitions
- **Why KlarDataLabs Just Works**: Benefits grid with themed gradient background
- **Latest Insights**: Content cards for recent articles with external links
- **Contact Us**: Lead form + office locations (Zurich, Oldenburg, Bangalore)
- **Footer**: Structured navigation and company links

## Highlights Implemented

- Responsive navigation with mobile menu behavior tuned for intermediate breakpoints
- Improved in-page anchor navigation for section jumps (`#services`, `#approach`, `#blog`, `#contact`)
- Reusable UI components under `src/components/ui`
- Theme-consistent visual refinements using existing design tokens
- Section-specific backgrounds, spacing, and typography improvements
- Interactive motion behaviors with performance-friendly transitions

## Project Structure

```txt
src/
  components/
    Navbar.tsx
    HeroSection.tsx
    ServicesSection.tsx
    BenefitsSection.tsx
    BlogSection.tsx
    ContactSection.tsx
    Footer.tsx
    ui/
      design-testimonial.tsx
      background-gradient-snippet.tsx
      features.tsx
      contact-card.tsx
      ...
  pages/
    Index.tsx
```

## Local Development

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Run

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Notes

- Styling is token-driven through Tailwind + CSS variables.
- UI primitives follow a shadcn-compatible structure via `components.json`.
- Main page entry is `src/pages/Index.tsx`.
