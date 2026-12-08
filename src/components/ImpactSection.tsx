import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, UsersRound, Layers3, Presentation, ClipboardCheck, HeartHandshake } from "lucide-react";
import { amelioImpact } from "@/data/transform";

const icons = [CalendarDays, UsersRound, Layers3, Presentation, ClipboardCheck, HeartHandshake];
const styles = [
  "tint-pink border-t-brand-magenta",
  "tint-blue border-t-brand-blue",
  "tint-gold border-t-brand-gold",
  "tint-teal border-t-brand-teal",
  "tint-purple border-t-primary",
  "tint-orange border-t-accent",
];

export default function ImpactSection() {
  const section = useRef<HTMLElement>(null);
  const started = useRef(false);
  const [progress, setProgress] = useState(1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = section.current;
    if (!node || typeof IntersectionObserver === "undefined" || typeof requestAnimationFrame === "undefined") return;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting) || started.current) return;
      started.current = true;
      observer.disconnect();
      const start = performance.now();
      setProgress(0);
      const tick = (now: number) => {
        const elapsed = Math.min((now - start) / 1600, 1);
        setProgress(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.2 });

    const onMotion = () => {
      if (motionPreference.matches) {
        cancelAnimationFrame(frame);
        observer.disconnect();
        setProgress(1);
      }
    };
    motionPreference.addEventListener("change", onMotion);
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motionPreference.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="impact-title" className="border-y border-border bg-secondary/35 py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-4 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">Our progress</p>
          <h2 id="impact-title" className="mb-4 text-3xl md:text-4xl">Our Impact at a Glance</h2>
          <p className="leading-relaxed text-muted-foreground">A snapshot of Amelio’s reach, activities and progress.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {amelioImpact.map((stat, index) => {
            const Icon = icons[index] ?? UsersRound;
            const value = `${Math.round(stat.value * progress)}${stat.suffix ?? ""}`;
            return (
              <motion.article
                key={stat.id}
                data-impact-card={stat.id}
                initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.09, ease: "easeOut" }}
                className={`bg-card h-full rounded-2xl border border-t-4 p-6 md:p-7 ${styles[index]}`}
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-background/60">
                  <Icon aria-hidden="true" className="h-6 w-6 text-foreground" />
                </div>
                <p className="min-h-14 text-5xl font-bold tabular-nums md:text-6xl">
                  <span aria-hidden="true" data-impact-value={stat.id}>{value}</span>
                  <span className="sr-only">{stat.value}{stat.suffix}</span>
                </p>
                <h3 className="mt-3 text-xl leading-snug">{stat.label}</h3>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
