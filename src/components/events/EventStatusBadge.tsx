import { cn } from "@/lib/utils";

/** Event status pill: "Upcoming" stays solid teal, "Completed" is the bubbly multi-colour gradient. */
export default function EventStatusBadge({ upcoming, className }: { upcoming: boolean; className?: string }) {
  if (upcoming) {
    return (
      <span className={cn("inline-block rounded-full bg-brand-teal px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-primary-foreground", className)}>
        Upcoming
      </span>
    );
  }

  return (
    <span className={cn("status-bubble inline-block rounded-full px-3.5 py-1 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-primary-foreground", className)}>
      Completed
    </span>
  );
}
