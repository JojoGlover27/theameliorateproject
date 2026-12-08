import healthcareFlyerUrl from "@/assets/transform-workshop-healthcare.jpg";
import recap1 from "@/assets/transform-healthcare-recap-1.webp";
import recap2 from "@/assets/transform-healthcare-recap-2.webp";
import recap3 from "@/assets/transform-healthcare-recap-3.webp";
import recap4 from "@/assets/transform-healthcare-recap-4.webp";
import recap5 from "@/assets/transform-healthcare-recap-5.webp";
import recap6 from "@/assets/transform-healthcare-recap-6.webp";
import recap7 from "@/assets/transform-healthcare-recap-7.webp";
import recap8 from "@/assets/transform-healthcare-recap-8.webp";
import recap9 from "@/assets/transform-healthcare-recap-9.webp";
import { describe, expect, it } from "vitest";
import { amelioImpact, transformImpact, getPublishedResources, getPublishedWorkshops, isCalendarDate, isValidExternalUrl, TRANSFORM_WHATSAPP_INVITE_URL, transformWorkshops, type TransformResource, type TransformWorkshop } from "./transform";

describe("TRANSform publication safeguards", () => {
  it("keeps the confirmed healthcare workshop date", () => {
    expect(transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30")?.date).toBe("2026-10-30");
  });
  it("keeps the confirmed workshop time in GMT", () => {
    const event = transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30");
    expect([event?.startTime, event?.endTime, event?.timeZone]).toEqual(["3:00 pm", "4:30 pm", "GMT"]);
  });
  it("keeps the owner's registration deadline", () => {
    expect(transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30")?.registrationDeadline).toBe("2026-10-28");
  });
  it("preserves registration and publication after the deadline", () => {
    const event = getPublishedWorkshops(transformWorkshops, "2026-10-31").find(event => event.id === "healthcare-spaces-2026-10-30");
    expect(event?.registrationUrl).toBe("https://docs.google.com/forms/d/e/1FAIpQLSevOrulfkz6VGzJpBJCHrsn5op1w8Ozb5LH-tNK9e179uCTrA/viewform");
  });
  it("uses the owner's TRANSform invitation", () => {
    expect(TRANSFORM_WHATSAPP_INVITE_URL).toBe("https://chat.whatsapp.com/JOLQZ4dGxmUE2sCNvYUvNb");
  });
  it("does not publish draft workshops based on a title", () => {
    expect(getPublishedWorkshops([{ id: "draft", title: "Draft workshop", status: "draft" }])).toEqual([]);
  });
  it("supports approved announcements without optional fields", () => {
    expect(getPublishedWorkshops([{ id: "approved", title: "Approved workshop", status: "approved" }]).map(event => event.id)).toEqual(["approved"]);
  });
  it("orders upcoming workshops chronologically before past workshops", () => {
    const records: TransformWorkshop[] = [
      { id: "past", title: "Past", status: "approved", date: "2026-10-01" },
      { id: "later", title: "Later", status: "approved", date: "2026-12-01" },
      { id: "next", title: "Next", status: "approved", date: "2026-11-01" },
    ];
    expect(getPublishedWorkshops(records, "2026-10-21").map(event => event.id)).toEqual(["next", "later", "past"]);
  });
  it("does not enable invalid registration destinations", () => {
    expect(isValidExternalUrl("javascript:alert(1)")).toBe(false);
    expect(isValidExternalUrl("https://example.org/register")).toBe(true);
  });
  it("publishes resources only when approved and verified", () => {
    const record: TransformResource = { id: "resource", title: "Resource", description: "Description", category: "Learning", source: "Source", url: "https://example.org/resource", status: "approved", verified: true };
    expect(getPublishedResources([record, { ...record, id: "unverified", verified: false }, { ...record, id: "draft", status: "draft" }, { ...record, id: "invalid", url: "#" }]).map(item => item.id)).toEqual(["resource"]);
  });
  it("rejects impossible dates instead of inventing their replacements", () => {
    expect(isCalendarDate("2026-02-30")).toBe(false);
    expect(isCalendarDate("2026-10-21")).toBe(true);
  });
});
describe("Owner-confirmed first-workshop impact", () => {
  it("keeps 1 workshop", () => { expect(transformImpact.find(item => item.id === "workshops")?.value).toBe(1); });
  it("keeps 27 participants", () => { expect(transformImpact.find(item => item.id === "participants")?.value).toBe(27); });
  it("keeps 71 registrations", () => { expect(transformImpact.find(item => item.id === "registrations")?.value).toBe(71); });
  it("keeps 21 feedback responses", () => { expect(transformImpact.find(item => item.id === "feedback")?.value).toBe(21); });
});

describe("Owner-approved Amelio impact", () => {
  it("shows 1+ Years Active", () => { expect(amelioImpact.find(item => item.id === "years-active")).toMatchObject({ value: 1, suffix: "+", label: "Years Active" }); });
  it("shows only 96 for Community Members", () => { expect(amelioImpact.find(item => item.id === "community-members")).toEqual({ id: "community-members", value: 96, label: "Community Members" }); });
  it("shows 4 Initiatives Launched", () => { expect(amelioImpact.find(item => item.id === "initiatives-launched")?.value).toBe(4); });
  it("shows 2 Workshops Conducted", () => { expect(amelioImpact.find(item => item.id === "workshops-conducted")?.value).toBe(2); });
  it("shows 1 Research & Needs Assessments", () => { expect(amelioImpact.find(item => item.id === "research-assessments")).toMatchObject({ value: 1, label: "Research & Needs Assessments" }); });
  it("shows only 197+ for Community Reached", () => { expect(amelioImpact.find(item => item.id === "community-reached")).toEqual({ id: "community-reached", value: 197, suffix: "+", label: "Community Reached" }); });
  it("keeps exactly six figures without card breakdowns", () => { expect(amelioImpact).toHaveLength(6); expect(amelioImpact.every(item => !("description" in item))).toBe(true); });
});

describe("Owner-supplied workshop recap", () => {
  it("opens with the workshop flyer, then the nine supplied slides in order (10 total)", () => { const slides = transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30")?.recap?.slides; expect(slides?.map(slide => slide.url)).toEqual([healthcareFlyerUrl, recap1, recap2, recap3, recap4, recap5, recap6, recap7, recap8, recap9]); });
  it("bundles every recap slide with the site so none depends on an external image host", () => { const slides = transformWorkshops.find(event => event.id === "healthcare-spaces-2026-10-30")?.recap?.slides ?? []; expect(slides).toHaveLength(10); expect(slides.slice(1).every(slide => !/^(https?:)?\/\//.test(slide.url) && slide.url.includes("transform-healthcare-recap"))).toBe(true); });
});
