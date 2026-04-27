'use client'

import * as React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export type InsightPost = {
  id: number | string
  image: string
  tag: 'Automation' | 'AI' | string
  title: string
  date: string
  excerpt: string
  link: string
}

export type FeaturesSectionProps = {
  title?: string
  subtitle?: string
  className?: string
  posts?: InsightPost[]
}

const DEFAULT_POSTS: InsightPost[] = [
  {
    id: 1,
    image: 'https://www.klardatalabs.com/images/KlarDataLabs-Automated%20Preliminary%20Accident%20Cost%20Estimation.png',
    tag: 'Automation',
    title: 'Automated Preliminary Accident Cost Estimation',
    date: 'Dec 17, 2025',
    excerpt:
      'Claims processing is slowed by fragmented manual intake. We built an AI system reducing adjuster handling time from 60–80 minutes to near-instant automated assessment.',
    link: 'https://www.linkedin.com/pulse/automated-preliminary-accident-cost-estimation-klardatalabs-t4vse',
  },
  {
    id: 2,
    image: 'https://www.klardatalabs.com/images/image2demo2.png',
    tag: 'Automation',
    title: 'Reinventing Talent Acquisition with AI-Augmented Architecture',
    date: 'Nov 26, 2025',
    excerpt:
      'Traditional ATS systems depend on keyword matching and introduce bias. We built a fully event-driven AI-augmented recruitment platform operating 24/7 with zero manual intervention.',
    link: 'https://www.linkedin.com/pulse/reinventing-talent-acquisition-event-driven-ai-augmented-etgif',
  },
  {
    id: 3,
    image: 'https://www.klardatalabs.com/images/blog2.png',
    tag: 'AI',
    title: 'Building an AI-Powered Policy Assistant: From MVP to Scalable Solution',
    date: 'Nov 16, 2025',
    excerpt:
      'Most organizations struggle with scattered policy documents. Our RAG-based policy assistant lets users query documents conversationally with answers grounded in source material.',
    link: 'https://www.linkedin.com/pulse/building-ai-powered-policy-assistant-from-mvp-scalable-solution-vhosf',
  },
]

export default function FeaturesSection({
  title = 'Latest Insights',
  subtitle = 'Knowledge Articles',
  className,
  posts = DEFAULT_POSTS,
}: FeaturesSectionProps) {
  return (
    <section className={cn('w-full', className)} aria-label={title}>
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <Badge variant="label">{subtitle}</Badge>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-background shadow-foreground/5 inset-ring-1 inset-ring-background ring-foreground/5 relative overflow-hidden rounded-2xl border border-border/60 shadow-md ring-1 transition-smooth hover:border-primary/35"
          >
            <div className="space-y-1 border-b border-border/60 p-4 pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="bg-muted size-2 rounded-full border border-black/5" />
                  <span className="bg-muted size-2 rounded-full border border-black/5" />
                  <span className="bg-muted size-2 rounded-full border border-black/5" />
                </div>
                <Badge variant={post.tag === 'AI' ? 'secondary' : 'coral'} className="self-start">
                  {post.tag}
                </Badge>
              </div>
            </div>

            <div className="aspect-video overflow-hidden bg-muted">
              <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-smooth hover:scale-[1.02]" />
            </div>

            <div className="p-5">
              <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-xl font-semibold leading-snug text-foreground transition-smooth hover:text-primary">
                {post.title}
              </a>
              <p className="mt-1 text-xs font-mono text-muted-foreground">{post.date}</p>
              <p className="mt-3 text-sm text-muted-foreground">{post.excerpt}</p>
              <a
                href={post.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent"
              >
                Read More <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
