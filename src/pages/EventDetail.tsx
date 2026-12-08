import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CalendarDays, Check, Clock3, ExternalLink, HandHeart, Lock, Mail, MapPin, ZoomIn } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RotatingKeywordsBar from "@/components/RotatingKeywordsBar";
import Footer from "@/components/Footer";
import NotFound from "@/pages/NotFound";
import EventRecapGallery from "@/components/events/EventRecapGallery";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { amelioEvents, formatEventDate, formatEventFormat, formatEventTime, getEventBySlug, getRegistrationUrl } from "@/data/events";

export default function EventDetail() {
  const { slug = "" } = useParams();
  const event = getEventBySlug(amelioEvents, slug);
  const [flyerOpen, setFlyerOpen] = useState(false);
  const flyerTrigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!event) return;
    document.title = `${event.title} | The Ameliorate Project`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previous = description?.content;
    if (description) description.content = event.shortDescription;
    window.scrollTo(0, 0);
    return () => { if (description && previous !== undefined) description.content = previous; };
  }, [event]);

  if (!event) return <NotFound />;

  const upcoming = event.category === "upcoming";
  const registrationUrl = getRegistrationUrl(event);
  const categoryAnchor = event.category === "upcoming" ? "upcoming-events" : event.category === "completed-workshops" ? "completed-workshops" : "community-engagements";

  return <div className="min-h-screen">
    <Navbar /><RotatingKeywordsBar />
    <main className="pt-32 md:pt-36 pb-16 md:pb-20" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <Button asChild variant="link" className="px-0 mb-8"><Link to={`/events-workshops#${categoryAnchor}`}><ArrowLeft aria-hidden="true" />Back to Events &amp; Workshops</Link></Button>
        <article>
          <header className="text-center max-w-4xl mx-auto mb-10">
            <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] ${upcoming ? "bg-brand-teal text-primary-foreground" : "bg-primary text-primary-foreground"}`}>{upcoming ? "Upcoming" : "Completed"}</span>
            <h1 className="text-4xl md:text-5xl leading-tight mt-5 mb-4">{event.title}</h1>
            {event.subtitle && <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">{event.subtitle}</p>}
          </header>

          <div className="max-w-xl mx-auto mb-10">
            <button ref={flyerTrigger} type="button" onClick={() => setFlyerOpen(true)} className="group relative block w-full overflow-hidden rounded-2xl bg-card shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary" aria-label={`Enlarge flyer for ${event.title}`}>
              <img src={event.flyer.url} alt={event.flyer.alt} width={1024} height={1536} loading="eager" fetchPriority="high" className="w-full h-auto object-contain" />
              <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-background/95 text-foreground shadow-md transition-transform group-hover:scale-105"><ZoomIn className="h-5 w-5" aria-hidden="true" /></span>
            </button>
            <p className="text-center text-sm text-muted-foreground mt-3">Select the flyer to enlarge it.</p>
          </div>

          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <div className="bg-card tint-purple border rounded-xl p-5"><CalendarDays className="h-5 w-5 text-primary mb-3" aria-hidden="true" /><dt className="font-semibold text-sm mb-1">Date</dt><dd className="text-sm text-muted-foreground"><time dateTime={event.date}>{formatEventDate(event.date)}</time></dd></div>
            <div className="bg-card tint-pink border rounded-xl p-5"><Clock3 className="h-5 w-5 text-brand-magenta mb-3" aria-hidden="true" /><dt className="font-semibold text-sm mb-1">Time</dt><dd className="text-sm text-muted-foreground">{formatEventTime(event)}</dd></div>
            <div className="bg-card tint-blue border rounded-xl p-5"><MapPin className="h-5 w-5 text-brand-blue mb-3" aria-hidden="true" /><dt className="font-semibold text-sm mb-1">Format</dt><dd className="text-sm text-muted-foreground">{formatEventFormat(event)}</dd></div>
            <div className="bg-card tint-gold border rounded-xl p-5"><HandHeart className="h-5 w-5 text-brand-gold mb-3" aria-hidden="true" /><dt className="font-semibold text-sm mb-1">Organiser</dt><dd className="text-sm text-muted-foreground">{event.organiser}</dd></div>
          </dl>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <section className="bg-card tint-pink border rounded-2xl p-6 md:p-8" aria-labelledby="about-event-title">
              <h2 id="about-event-title" className="text-2xl md:text-3xl mb-5">About this {event.category === "community-engagements" ? "event" : "workshop"}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">{event.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
            </section>
            <section className="bg-card tint-teal border rounded-2xl p-6 md:p-8" aria-labelledby="objectives-event-title">
              <h2 id="objectives-event-title" className="text-2xl md:text-3xl mb-5">{upcoming ? "Event objectives" : "Workshop objectives"}</h2>
              <ul className="space-y-4">{event.objectives.map(objective => <li key={objective} className="flex gap-3 text-muted-foreground leading-relaxed"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal/15 mt-0.5"><Check className="h-4 w-4 text-brand-teal" aria-hidden="true" /></span><span>{objective}</span></li>)}</ul>
            </section>
          </div>

          <section className="bg-card tint-blue border rounded-2xl p-6 md:p-8 mb-8" aria-labelledby="participation-event-title">
            <h2 id="participation-event-title" className="text-2xl md:text-3xl mb-5">{upcoming ? "Registration & participation" : "Participation information"}</h2>
            <p className="text-muted-foreground leading-relaxed">{event.participation}</p>
            {registrationUrl && <div className="mt-6"><Button asChild size="lg" className="h-auto min-h-11 whitespace-normal py-3 bg-brand-teal text-primary-foreground hover:bg-brand-teal/90"><a href={registrationUrl} target="_blank" rel="noopener noreferrer">Register Now <ExternalLink aria-hidden="true" /></a></Button>{event.registrationDeadline && <p className="text-sm font-semibold mt-3">Registration closes on <time dateTime={event.registrationDeadline}>{formatEventDate(event.registrationDeadline, false)}</time>.</p>}</div>}
            {event.privacy && <div className="flex gap-3 mt-6 pt-6 border-t border-border"><Lock className="h-5 w-5 text-brand-blue shrink-0 mt-1" aria-hidden="true" /><div><h3 className="text-xl mb-2">Privacy and confidentiality</h3><p className="text-sm text-muted-foreground leading-relaxed">{event.privacy}</p></div></div>}
          </section>

          {event.recap && <section className="bg-card tint-purple border rounded-2xl p-6 md:p-8 mb-8" aria-labelledby="recap-event-title"><h2 id="recap-event-title" className="text-2xl md:text-3xl mb-4">Workshop recap</h2><p className="text-muted-foreground leading-relaxed mb-7">{event.recap.summary}</p><EventRecapGallery slides={event.recap.slides ?? []} /></section>}

          <section className="rounded-2xl border border-brand-gold/35 bg-brand-gold/10 p-6 md:p-8" aria-labelledby="questions-event-title"><div className="flex gap-4"><Mail className="h-6 w-6 text-brand-gold shrink-0 mt-1" aria-hidden="true" /><div><h2 id="questions-event-title" className="text-2xl mb-3">Questions?</h2><p className="text-muted-foreground leading-relaxed">Contact <a href={`mailto:${event.contactEmail}`} className="text-primary underline underline-offset-2 hover:text-primary/80">{event.contactEmail}</a> if you have questions about this {event.category === "community-engagements" ? "event" : "workshop"} or would like to learn more about Amelio’s activities.</p><p className="text-sm font-semibold mt-5">The Ameliorate Project (Amelio) · Better, Without Barriers.</p></div></div></section>
        </article>
      </div>
    </main>
    <Footer />
    <Dialog open={flyerOpen} onOpenChange={setFlyerOpen}><DialogContent onCloseAutoFocus={event => { event.preventDefault(); flyerTrigger.current?.focus(); }} className="max-w-4xl w-[calc(100%-2rem)] max-h-[90vh] overflow-auto motion-reduce:animate-none"><DialogTitle>{event.title} · Flyer</DialogTitle><DialogDescription className="sr-only">Enlarged original event flyer.</DialogDescription><img src={event.flyer.url} alt={event.flyer.alt} className="w-full max-h-[72vh] object-contain" /></DialogContent></Dialog>
  </div>;
}
