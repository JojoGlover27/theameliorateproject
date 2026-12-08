import { useEffect } from "react";
import { CalendarDays, CheckCircle2, Users } from "lucide-react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RotatingKeywordsBar from "@/components/RotatingKeywordsBar";
import Footer from "@/components/Footer";
import EventCard from "@/components/events/EventCard";
import { amelioEvents, eventCategories, getEventsByCategory, type EventCategory } from "@/data/events";

const categoryStyles: Record<EventCategory, { tint: string; icon: typeof CalendarDays }> = {
  upcoming: { tint: "tint-teal", icon: CalendarDays },
  "completed-workshops": { tint: "tint-purple", icon: CheckCircle2 },
  "community-engagements": { tint: "tint-gold", icon: Users },
};

export default function EventsWorkshops() {
  const location = useLocation();

  useEffect(() => {
    document.title = "Events & Workshops | The Ameliorate Project";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previous = description?.content;
    if (description) description.content = "Explore upcoming events, completed workshops and community engagements from The Ameliorate Project.";
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : undefined;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    return () => { if (description && previous !== undefined) description.content = previous; };
  }, [location.hash]);

  return <div className="min-h-screen">
    <Navbar /><RotatingKeywordsBar />
    <main>
      <header className="pt-32 md:pt-36 pb-12 border-b border-border" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto max-w-6xl px-4 md:px-8">
          <p className="text-sm uppercase tracking-widest text-primary mb-3 font-semibold">LEARN · CONNECT · TAKE PART</p>
          <h1 className="text-4xl md:text-6xl mb-5">Events &amp; Workshops</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">Discover future activities and revisit the workshops and community engagements that have brought people together through The Ameliorate Project.</p>
        </div>
      </header>

      <nav aria-label="Event categories" className="border-b border-border bg-background/95">
        <div className="container mx-auto max-w-6xl px-4 md:px-8 py-5 grid sm:grid-cols-3 gap-3">
          {eventCategories.map((category, index) => <a key={category.id} href={`#${category.anchor}`} className={`rounded-full border px-4 py-3 text-center text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${index === 0 ? "bg-brand-teal text-primary-foreground border-brand-teal hover:bg-brand-teal/90" : index === 1 ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90" : "bg-brand-gold text-primary-foreground border-brand-gold hover:bg-brand-gold/90"}`}>{category.label}</a>)}
        </div>
      </nav>

      {eventCategories.map(category => {
        const events = getEventsByCategory(amelioEvents, category.id);
        const { icon: Icon, tint } = categoryStyles[category.id];
        return <section key={category.id} id={category.anchor} aria-labelledby={`${category.anchor}-title`} className={`py-14 md:py-20 scroll-mt-32 ${category.id === "completed-workshops" ? "bg-secondary/35 border-y border-border" : ""}`}>
          <div className="container mx-auto max-w-6xl px-4 md:px-8">
            <div className="flex items-start gap-4 mb-8">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${category.id === "upcoming" ? "bg-brand-teal/15 text-brand-teal" : category.id === "completed-workshops" ? "bg-primary/10 text-primary" : "bg-brand-gold/20 text-foreground"}`}><Icon className="h-6 w-6" aria-hidden="true" /></span>
              <div><h2 id={`${category.anchor}-title`} className="text-3xl md:text-4xl mb-2">{category.label}</h2><p className="text-muted-foreground">{category.id === "upcoming" ? "Future workshops, programmes and community activities." : category.id === "completed-workshops" ? "An archive of learning and shared experiences." : "Activities that brought our communities together."}</p></div>
            </div>
            {events.length ? <div className={`grid gap-7 ${events.length === 1 ? "max-w-md" : "md:grid-cols-2"}`}>{events.map(event => <EventCard key={event.slug} event={event} tint={tint} />)}</div> : <div className={`bg-card ${tint} border rounded-2xl p-7 md:p-9 flex items-start gap-5`}><Icon className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" /><div><h3 className="text-2xl mb-3">{category.id === "upcoming" ? "More to come" : "Watch this space"}</h3><p className="text-muted-foreground leading-relaxed max-w-3xl">{category.emptyMessage}</p></div></div>}
          </div>
        </section>;
      })}
    </main>
    <Footer />
  </div>;
}
