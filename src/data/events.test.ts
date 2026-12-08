import { describe, expect, it } from "vitest";
import { amelioEvents, eventCategories, getEventBySlug, getEventsByCategory, getRegistrationUrl, type AmelioEvent } from "./events";

const today = "2026-12-08";

describe("Events & Workshops categories", () => {
  it("keeps Upcoming Events, Completed Workshops and Community Engagements independently addressable", () => {
    expect(eventCategories.map(category => [category.id, category.anchor])).toEqual([
      ["upcoming", "upcoming-events"],
      ["completed-workshops", "completed-workshops"],
      ["community-engagements", "community-engagements"],
    ]);
  });

  it("retains an empty Upcoming Events category when no future event is supplied", () => {
    expect(getEventsByCategory(amelioEvents, "upcoming", today)).toEqual([]);
    expect(eventCategories.find(category => category.id === "upcoming")?.emptyMessage).toBeTruthy();
  });

  it("retains Community Engagements when no approved engagement is supplied", () => {
    expect(getEventsByCategory(amelioEvents, "community-engagements", today)).toEqual([]);
  });
});

describe("Completed workshop archive", () => {
  it("publishes the two supplied past workshops, newest first", () => {
    expect(getEventsByCategory(amelioEvents, "completed-workshops", today).map(event => event.slug)).toEqual([
      "when-we-stop-hiv-medication-defaulting",
      "online-transformation-workshop-healthcare-spaces",
    ]);
  });

  it("keeps the TRANSform workshop date, time and online format", () => {
    const event = getEventBySlug(amelioEvents, "online-transformation-workshop-healthcare-spaces", today);
    expect(event).toMatchObject({ date: "2026-10-30", startTime: "3:00 pm", endTime: "4:30 pm", timeZone: "GMT", format: "online" });
  });

  it("keeps the HIV workshop date, time and Google Meet format", () => {
    const event = getEventBySlug(amelioEvents, "when-we-stop-hiv-medication-defaulting", today);
    expect(event).toMatchObject({ date: "2026-11-29", startTime: "4:30 pm", endTime: "6:30 pm", timeZone: "GMT", format: "online", venue: "Google Meet" });
  });

  it("does not expose active registration for either completed workshop", () => {
    expect(getEventsByCategory(amelioEvents, "completed-workshops", today).every(event => getRegistrationUrl(event) === undefined)).toBe(true);
  });

  it("keeps the three owner-supplied HIV workshop objectives", () => {
    expect(getEventBySlug(amelioEvents, "when-we-stop-hiv-medication-defaulting", today)?.objectives).toHaveLength(3);
  });

  it("reuses the supplied TRANSform recap and original flyer", () => {
    const event = getEventBySlug(amelioEvents, "online-transformation-workshop-healthcare-spaces", today);
    expect(event?.recap?.slides).toHaveLength(10);
    expect(event?.flyer.url).toBe(event?.recap?.slides[0].url);
  });
});

describe("Upcoming event safeguards", () => {
  const futureEvent: AmelioEvent = {
    ...amelioEvents[1],
    slug: "future-event",
    category: "upcoming",
    date: "2027-01-15",
    registrationUrl: "https://example.org/register",
  };

  it("allows a valid registration link only for upcoming events", () => {
    expect(getRegistrationUrl(futureEvent)).toBe("https://example.org/register");
    expect(getRegistrationUrl({ ...futureEvent, category: "completed-workshops" })).toBeUndefined();
    expect(getRegistrationUrl({ ...futureEvent, registrationUrl: "javascript:alert(1)" })).toBeUndefined();
  });

  it("does not list a past event as upcoming or publish a draft", () => {
    expect(getEventsByCategory([{ ...futureEvent, date: "2026-12-07" }], "upcoming", today)).toEqual([]);
    expect(getEventsByCategory([{ ...futureEvent, status: "draft" }], "upcoming", today)).toEqual([]);
  });
});
