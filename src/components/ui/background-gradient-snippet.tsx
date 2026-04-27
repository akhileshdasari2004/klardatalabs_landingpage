import { cn } from "@/lib/utils";

type BackgroundGradientSnippetProps = {
  className?: string;
};

export default function BackgroundGradientSnippet({ className }: BackgroundGradientSnippetProps) {
  return (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)} aria-hidden>
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_560px_at_50%_220px,hsl(var(--coral)/0.22),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.08)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.08)_1px,transparent_1px)] bg-[size:20px_20px]" />
    </div>
  );
}
