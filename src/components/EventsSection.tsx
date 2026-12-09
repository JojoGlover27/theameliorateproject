import { ArrowRight, CalendarDays, CheckCircle2, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import EventCard from "@/components/events/EventCard";
import { amelioEvents, eventCategories, getEventsByCategory } from "@/data/events";

const categoryStyles = {
  upcoming: { icon: CalendarDays, tint: "tint-teal", colour: "bg-brand-teal text-primary-foreground" },
  "completed-workshops": { icon: CheckCircle2, tint: "tint-purple", colour: "bg-primary text-primary-foreground" },
  "community-engagements": { icon: Users, tint: "tint-gold", colour: "bg-brand-gold text-primary-foreground" },
};

export default function EventsSection() {
  return (
    <section id="events-workshops" aria-labelledby="homepage-events-title" className="py-16 md:py-24 bg-background scroll-mt-32">
      <div className="container mx-auto max-w-6xl px-4 md:px-8">
        <AnimatedSection>
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-3">Learn · Connect · Take Part</p>
            <h2 id="homepage-events-title" className="text-3xl md:text-4xl mb-4">Events &amp; Workshops</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Discover upcoming activities and revisit the workshops and community engagements that bring us together.</p>
          </div>
        </AnimatedSection>
        <nav aria-label="Homepage event categories" className="grid sm:grid-cols-3 gap-3 mb-10">
          {eventCategories.map(category => (
            <a key={category.id} href={`#home-${category.anchor}`} className={`rounded-full px-4 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${categoryStyles[category.id].colour}`}>
              {category.label}
            </a>
          ))}
        </nav>
        <div className="space-y-10">
          {eventCategories.map(category => {
            const events = getEventsByCategory(amelioEvents, category.id);
            const { icon: Icon, tint } = categoryStyles[category.id];
            return (
              <section key={category.id} id={`home-${category.anchor}`} aria-labelledby={`home-${category.anchor}-title`} className="scroll-mt-32">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <h3 id={`home-${category.anchor}-title`} className="text-2xl md:text-3xl flex items-center gap-3"><Icon className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />{category.label}</h3>
                  <Link to={`/events-workshops#${category.anchor}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">Explore {category.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </div>
                {events.length ? (
                  <div className="grid md:grid-cols-2 gap-7">{events.map(event => <EventCard key={event.slug} event={event} tint={tint} />)}</div>
                ) : (
                  <div className={`bg-card ${tint} border rounded-2xl p-6 md:p-8`}><p className="text-muted-foreground leading-relaxed">{category.emptyMessage}</p></div>
                )}
              </section>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <Button asChild className="h-auto min-h-11 py-3 whitespace-normal"><Link to="/events-workshops">View all Events &amp; Workshops<ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </section>
  );
}