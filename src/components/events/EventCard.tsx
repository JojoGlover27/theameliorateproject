import { ArrowRight, CalendarDays, Clock3, ExternalLink, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { formatEventDate, formatEventFormat, formatEventTime, getRegistrationUrl, type AmelioEvent } from "@/data/events";

export default function EventCard({ event, tint }: { event: AmelioEvent; tint: string }) {
  const registrationUrl = getRegistrationUrl(event);
  const upcoming = event.category === "upcoming";
  const detailPath = `/events-workshops/${event.slug}`;

  return <article className={`bg-card ${tint} border rounded-2xl overflow-hidden flex flex-col h-full`}>
    <Link to={detailPath} className="block bg-background/45 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary" aria-label={`View details for ${event.title}`}>
      <img src={event.flyer.url} alt={event.flyer.alt} width={1024} height={1536} loading="lazy" className="w-full aspect-[4/5] object-contain" />
    </Link>
    <div className="p-6 flex flex-col flex-1">
      <span className={`self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] ${upcoming ? "bg-brand-teal text-primary-foreground" : "bg-primary text-primary-foreground"}`}>{upcoming ? "Upcoming" : "Completed"}</span>
      <h3 className="text-2xl leading-tight mt-4 mb-2"><Link to={detailPath} className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm">{event.title}</Link></h3>
      {event.subtitle && <p className="font-medium text-sm leading-relaxed mb-4">{event.subtitle}</p>}
      <dl className="space-y-2.5 text-sm text-muted-foreground mb-5">
        <div className="flex gap-2.5"><CalendarDays className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="sr-only">Date</dt><dd><time dateTime={event.date}>{formatEventDate(event.date)}</time></dd></div></div>
        <div className="flex gap-2.5"><Clock3 className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="sr-only">Time</dt><dd>{formatEventTime(event)}</dd></div></div>
        <div className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" /><div><dt className="sr-only">Format</dt><dd>{formatEventFormat(event)}</dd></div></div>
      </dl>
      <p className="text-sm text-muted-foreground leading-relaxed mb-6">{event.shortDescription}</p>
      <div className="mt-auto flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
        <Button asChild className="h-auto min-h-11 whitespace-normal py-3"><Link to={detailPath}>View Details <ArrowRight aria-hidden="true" /></Link></Button>
        {registrationUrl && <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal py-3 border-brand-teal text-brand-teal hover:bg-brand-teal/10"><a href={registrationUrl} target="_blank" rel="noopener noreferrer">Register Now <ExternalLink aria-hidden="true" /></a></Button>}
      </div>
    </div>
  </article>;
}
