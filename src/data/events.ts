import hivFlyer from "@/assets/when-we-stop-workshop.webp.asset.json";
import { isCalendarDate, isValidExternalUrl, transformWorkshops } from "./transform";

export type EventCategory = "upcoming" | "completed-workshops" | "community-engagements";
export type EventFormat = "online" | "in-person" | "hybrid";

export interface AmelioEvent {
  slug: string;
  title: string;
  subtitle?: string;
  status: "draft" | "approved";
  category: EventCategory;
  date: string;
  startTime: string;
  endTime: string;
  timeZone: string;
  format: EventFormat;
  venue?: string;
  organiser: string;
  flyer: { url: string; alt: string };
  shortDescription: string;
  about: string[];
  objectives: string[];
  participation: string;
  privacy?: string;
  contactEmail: string;
  registrationUrl?: string;
  registrationDeadline?: string;
  recap?: { summary: string; slides: { url: string; alt: string }[] };
}

export const eventCategories: readonly {
  id: EventCategory;
  label: string;
  anchor: string;
  emptyMessage: string;
}[] = [
  {
    id: "upcoming",
    label: "Upcoming Events",
    anchor: "upcoming-events",
    emptyMessage: "No upcoming events at the moment. Check back soon for announcements about our workshops, programmes and community engagements.",
  },
  {
    id: "completed-workshops",
    label: "Completed Workshops",
    anchor: "completed-workshops",
    emptyMessage: "No completed workshops have been added to the archive yet.",
  },
  {
    id: "community-engagements",
    label: "Community Engagements",
    anchor: "community-engagements",
    emptyMessage: "No community engagements have been added yet. Check back soon for news and updates from our community activities.",
  },
];

const healthcareWorkshop = transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30");
const healthcareFlyer = healthcareWorkshop?.flyers?.[0];

export const amelioEvents: AmelioEvent[] = [
  {
    slug: "online-transformation-workshop-healthcare-spaces",
    title: "Online TRANSformation Workshop",
    subtitle: "Navigating Healthcare Spaces as a Trans, Non-binary and Gender-Diverse Person",
    status: "approved",
    category: "completed-workshops",
    date: "2026-10-30",
    startTime: "3:00 pm",
    endTime: "4:30 pm",
    timeZone: "GMT",
    format: "online",
    organiser: "TRANSform · The Ameliorate Project",
    flyer: healthcareFlyer ?? { url: "", alt: "Online TRANSformation Workshop flyer" },
    shortDescription: "A supportive community workshop explored safer healthcare navigation, privacy, disclosure, patient dignity, safety and healthcare system responsibilities.",
    about: [
      "This interactive workshop created a supportive space for sharing experiences, discussing challenges in accessing healthcare, and exploring practical ways to navigate healthcare spaces with greater confidence, dignity and respect.",
      "Participants shared positive and difficult experiences of healthcare services, learned from one another and explored more inclusive, respectful and affirming healthcare experiences.",
    ],
    objectives: [
      "Explore informed healthcare decisions and personal disclosure.",
      "Discuss preparing for consultations, communicating boundaries and protecting privacy.",
      "Share approaches to responding to discrimination while prioritising safety, patient dignity and healthcare system responsibilities.",
    ],
    participation: "This workshop has taken place. Participants registered in advance, and the Google Meet joining link was shared using the email address or WhatsApp contact provided after registration. Registration is now closed.",
    privacy: healthcareWorkshop?.narrative?.privacy,
    contactEmail: "info@ameliorateproject.org",
    recap: healthcareWorkshop?.recap,
  },
  {
    slug: "when-we-stop-hiv-medication-defaulting",
    title: "WHEN WE STOP: HIV Medication Defaulting, the Consequences and Re-engaging",
    status: "approved",
    category: "completed-workshops",
    date: "2026-11-29",
    startTime: "4:30 pm",
    endTime: "6:30 pm",
    timeZone: "GMT",
    format: "online",
    venue: "Google Meet",
    organiser: "The Ameliorate Project",
    flyer: {
      url: new URL(hivFlyer.url, "https://theameliorateproject.lovable.app").href,
      alt: "Original community workshop poster for WHEN WE STOP: HIV Medication Defaulting, the Consequences and Re-engaging, held online on Sunday, 29 November 2026.",
    },
    shortDescription: "A community workshop explored HIV medication defaulting, its consequences and the importance of re-engaging with treatment and care.",
    about: [
      "WHEN WE STOP was a community workshop organised by The Ameliorate Project to explore HIV medication defaulting, its consequences and the importance of re-engaging with treatment and care.",
      "The workshop provided an opportunity for open discussion, shared experiences and collective learning around the challenges associated with interrupting HIV medication. It also encouraged participants to explore practical ways of maintaining consistency with HIV treatment and supporting continued engagement in care.",
    ],
    objectives: [
      "Understanding the risks and consequences of HIV medication defaulting.",
      "Learning practical ways to stay consistent with HIV treatment.",
      "Sharing experiences and identifying solutions together.",
    ],
    participation: "This workshop has taken place. Registration is closed, and no Google Meet joining link is active on this archive page.",
    contactEmail: "info@ameliorateproject.org",
  },
];

function currentDate() {
  return new Date().toISOString().slice(0, 10);
}

function isApprovedEvent(event: AmelioEvent) {
  return event.status === "approved" && event.title.trim().length > 0 && isCalendarDate(event.date) && event.flyer.url.trim().length > 0;
}

export function getEventsByCategory(records: AmelioEvent[], category: EventCategory, today = currentDate()) {
  return records
    .filter(event => isApprovedEvent(event) && event.category === category)
    .filter(event => category === "upcoming" ? event.date >= today : event.date < today)
    .sort((a, b) => category === "upcoming" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
}

export function getEventBySlug(records: AmelioEvent[], slug: string, today = currentDate()) {
  return records.find(event => event.slug === slug && isApprovedEvent(event) && getEventsByCategory([event], event.category, today).length === 1);
}

export function getRegistrationUrl(event: AmelioEvent) {
  return event.category === "upcoming" && isValidExternalUrl(event.registrationUrl) ? event.registrationUrl : undefined;
}

export function formatEventDate(value: string, includeWeekday = true) {
  return new Intl.DateTimeFormat("en-GH", {
    ...(includeWeekday ? { weekday: "long" as const } : {}),
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function formatEventTime(event: Pick<AmelioEvent, "startTime" | "endTime" | "timeZone">) {
  return `${event.startTime} – ${event.endTime} (${event.timeZone})`;
}

export function formatEventFormat(event: Pick<AmelioEvent, "format" | "venue">) {
  const format = event.format === "in-person" ? "In-person" : event.format === "hybrid" ? "Hybrid" : "Online";
  return event.venue ? `${format} (${event.venue})` : format;
}
