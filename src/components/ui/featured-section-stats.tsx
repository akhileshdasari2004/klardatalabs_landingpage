"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

export default function FeaturedSectionStats() {
  const data = [
    { name: "Jan", value: 20 },
    { name: "Feb", value: 40 },
    { name: "Mar", value: 60 },
    { name: "Apr", value: 80 },
    { name: "May", value: 100 },
    { name: "Jun", value: 130 },
    { name: "Jul", value: 160 },
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container text-left">
        <h3 className="text-2xl md:text-4xl font-medium text-foreground mb-12 max-w-5xl">
          Powering teams with real-time insights.{" "}
          <span className="text-muted-foreground text-lg md:text-3xl">
            Our next-gen analytics dashboard helps you track performance, manage clients, and make
            data-driven decisions in seconds.
          </span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
          <div>
            <p className="text-3xl font-semibold text-foreground">50,000+</p>
            <p className="text-muted-foreground">Projects Managed</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-foreground">99.9%</p>
            <p className="text-muted-foreground">Uptime Guarantee</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-foreground">1,200+</p>
            <p className="text-muted-foreground">Enterprise Clients</p>
          </div>
          <div>
            <p className="text-3xl font-semibold text-foreground">1.2s</p>
            <p className="text-muted-foreground">Avg. Response Time</p>
          </div>
        </div>

        <div className="w-full h-56 mt-10 rounded-2xl border border-border bg-card/60 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="statsBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <Tooltip
                cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
                contentStyle={{
                  background: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.75rem",
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#statsBlue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
