import { Activity, Map as MapIcon, MessageCircle } from "lucide-react";
import DottedMap from "dotted-map";
import { Area, AreaChart, CartesianGrid } from "recharts";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import BackgroundGradientSnippet from "@/components/ui/background-gradient-snippet";

export function Features() {
  return (
    <section id="approach" className="relative isolate px-4 py-16 md:py-24">
      <BackgroundGradientSnippet className="rounded-3xl" />
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-primary/80 border-primary/20 bg-primary/10 mx-auto inline-flex rounded-sm border px-3 py-1 text-xs font-mono uppercase tracking-widest">
          Our Benefits
        </p>
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">Why KlarDataLabs just works</h2>
      </div>
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-2">
        <div>
          <div className="p-6 sm:p-10">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <MapIcon className="size-4" />
              Easy to Integrate
            </span>

            <p className="mt-6 text-2xl font-semibold tracking-tight text-foreground">
              Our consultants embed seamlessly into your existing enterprise architecture with minimal friction.
            </p>
          </div>

          <div aria-hidden className="relative">
            <div className="absolute inset-0 z-10 m-auto size-fit">
              <div className="rounded-[--radius] bg-background relative z-[1] flex size-fit w-fit items-center gap-2 border border-border px-3 py-1 text-xs font-medium shadow-md shadow-black/5">
                <span className="text-lg">🇨🇩</span> Last connection from DR Congo
              </div>
              <div className="rounded-[--radius] bg-background absolute inset-2 -bottom-2 mx-auto border border-border px-3 py-4 text-xs font-medium shadow-md shadow-black/5" />
            </div>

            <div className="relative overflow-hidden">
              <div className="absolute inset-0 z-[1] bg-gradient-to-b from-transparent to-background/85" />
              <Map />
            </div>
          </div>
        </div>
        <div className="overflow-hidden border-t border-border bg-muted p-6 sm:p-10 md:border-0 md:border-l">
          <div className="relative z-10">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <MessageCircle className="size-4" />
              Your Business, Our Expertise
            </span>

            <p className="my-6 text-2xl font-semibold tracking-tight text-foreground">
              Maintain full control over your operations while leveraging our deep SAP, ServiceNow, and AI knowledge.
            </p>
          </div>
          <div aria-hidden className="flex flex-col gap-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex size-5 items-center justify-center rounded-full border border-border">
                  <span className="size-3 rounded-full bg-primary" />
                </span>
                <span className="text-muted-foreground text-xs">Sat 22 Feb</span>
              </div>
              <div className="rounded-[--radius] bg-background mt-1.5 w-3/5 border border-border p-3 text-xs text-foreground">
                Looking to automate workflows across teams with minimal disruption.
              </div>
            </div>

            <div>
              <div className="rounded-[--radius] mb-1 ml-auto w-3/5 bg-primary p-3 text-xs text-primary-foreground">
                We can deliver structured rollout support, fast onboarding, and measurable business outcomes.
              </div>
              <span className="text-muted-foreground block text-right text-xs">Now</span>
            </div>
          </div>
        </div>
        <div className="col-span-full border-y border-border p-10">
          <p className="text-center text-3xl font-semibold text-foreground lg:text-5xl">No Heavy Onboarding</p>
          <p className="text-muted-foreground mx-auto mt-3 max-w-3xl text-center text-sm md:text-base">
            Get up and running in days, not months. Our structured approach ensures a smooth start from day one.
          </p>
        </div>
        <div className="relative col-span-full">
          <div className="absolute z-10 max-w-lg px-6 pr-12 pt-6 md:px-10 md:pt-10">
            <span className="text-muted-foreground flex items-center gap-2 text-sm">
              <Activity className="size-4" />
              Drive Real ROI
            </span>

            <p className="my-6 text-2xl font-semibold tracking-tight text-foreground">
              Transform operational costs into measurable business value and competitive advantage.
              <span className="text-muted-foreground"> Europe-based expertise and end-to-end ownership from strategy to execution.</span>
            </p>
          </div>
          <MonitoringChart />
        </div>
      </div>
    </section>
  );
}

const map = new DottedMap({ height: 55, grid: "diagonal" });
const points = map.getPoints();

const Map = () => {
  const viewBox = "0 0 120 60";
  return (
    <svg viewBox={viewBox} style={{ backgroundColor: "hsl(var(--background))" }}>
      {points.map((point, index) => (
        <circle key={index} cx={point.x} cy={point.y} r={0.15} fill="hsl(var(--muted-foreground))" />
      ))}
    </svg>
  );
};

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#f97316",
  },
  mobile: {
    label: "Mobile",
    color: "#fb923c",
  },
} satisfies ChartConfig;

const chartData = [
  { month: "May", desktop: 56, mobile: 224 },
  { month: "June", desktop: 56, mobile: 224 },
  { month: "January", desktop: 126, mobile: 252 },
  { month: "February", desktop: 205, mobile: 410 },
  { month: "March", desktop: 200, mobile: 126 },
  { month: "April", desktop: 400, mobile: 800 },
];

const MonitoringChart = () => {
  return (
    <ChartContainer className="h-[30rem] w-full md:h-96" config={chartConfig}>
      <AreaChart
        accessibilityLayer
        data={chartData}
        margin={{
          left: 0,
          right: 0,
        }}
      >
        <defs>
          <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-desktop)" stopOpacity={0.8} />
            <stop offset="55%" stopColor="var(--color-desktop)" stopOpacity={0.1} />
          </linearGradient>
          <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-mobile)" stopOpacity={0.8} />
            <stop offset="55%" stopColor="var(--color-mobile)" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} />
        <ChartTooltip active cursor={false} content={<ChartTooltipContent />} />
        <Area
          strokeWidth={2}
          dataKey="mobile"
          type="stepBefore"
          fill="url(#fillMobile)"
          fillOpacity={0.1}
          stroke="var(--color-mobile)"
          stackId="a"
        />
        <Area
          strokeWidth={2}
          dataKey="desktop"
          type="stepBefore"
          fill="url(#fillDesktop)"
          fillOpacity={0.1}
          stroke="var(--color-desktop)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
};
