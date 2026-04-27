import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "We Listen First",
    desc: "During our free assessment call, we truly understand your business goals, challenges, and priorities to craft solutions that deliver real value.",
  },
  {
    n: "02",
    title: "From Ideas to Action",
    desc: "We develop an initial concept or demo for your first project, with access to a sample system and full supporting documentation.",
  },
  {
    n: "03",
    title: "Clarify & Collaborate",
    desc: "We align on all requirements and identify the right consultants for each functional area for a perfect fit.",
  },
  {
    n: "04",
    title: "Project Kickoff",
    desc: "After agreement is finalized, we move quickly into execution with clear milestones and a confident transformation start.",
  },
];

export function Features() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:max-w-5xl">
        <div className="mb-10 text-center">
          <p className="text-primary/80 border-primary/20 bg-primary/10 mx-auto inline-flex rounded-sm border px-3 py-1 text-xs font-mono uppercase tracking-widest">
            How We Work
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Our Approach &amp; Steps</h2>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {steps.map((step) => (
            <Card key={step.n} className="border-border bg-gradient-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-accent text-primary-foreground flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold shadow-glow">
                    {step.n}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card className="border-border">
            <CardContent className="grid h-full pt-6 sm:grid-cols-2">
              <div className="relative z-10 flex flex-col justify-between space-y-8">
                <div className="relative flex size-12 items-center justify-center rounded-full border border-border">
                  <Shield className="size-5 text-primary" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-medium text-foreground">Structured Delivery</h2>
                  <p className="text-sm text-muted-foreground">Clear milestones, transparent execution, and outcome-focused implementation.</p>
                </div>
              </div>
              <div className="mt-6 border-t border-border pt-6 sm:ml-6 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="h-full rounded-lg border border-border bg-muted p-4">
                  <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">Progress</p>
                  <div className="mt-3 h-2 w-full rounded-full bg-background">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-accent" />
                  </div>
                  <p className="mt-2 text-xs text-foreground">Implementation readiness: 80%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="grid h-full pt-6 sm:grid-cols-2">
              <div className="relative z-10 flex flex-col justify-between space-y-8">
                <div className="relative flex size-12 items-center justify-center rounded-full border border-border">
                  <Users className="size-5 text-primary" strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-medium text-foreground">Right Team Match</h2>
                  <p className="text-sm text-muted-foreground">Consultants are aligned to each functional area for faster and cleaner delivery.</p>
                </div>
              </div>
              <div className="mt-6 border-t border-border pt-6 sm:ml-6 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="space-y-3">
                  {["SAP", "Digital", "AI"].map((tag) => (
                    <div key={tag} className="inline-flex items-center rounded border border-border bg-muted px-2 py-1 text-xs text-foreground">
                      {tag} Consultant Ready
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
