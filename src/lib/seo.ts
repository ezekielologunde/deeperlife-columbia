import type { Metadata } from "next";

export const SITE_URL = "https://deeperlifecolumbia.org";
export const SITE_NAME = "Deeper Life Bible Church Columbia";
const TITLE_SUFFIX = "Deeper Life Columbia";
const OG_IMAGE = "/images/gallery/congregation-wide.jpg";

/** Shorten text to at most `max` chars, cutting on a word boundary. */
export function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sp = cut.lastIndexOf(" ");
  return (sp > max * 0.6 ? cut.slice(0, sp) : cut).replace(/[\s,;:.\-–—]+$/, "") + "…";
}

/** Keep a description in the 120-155 char range. */
export function describe(text: string, filler = "Deeper Life Bible Church, Columbia, Maryland."): string {
  let t = text.replace(/\s+/g, " ").trim();
  if (t.length < 120) t = `${t} ${filler}`;
  return clip(t, 155);
}

type PageMetaInput = {
  title: string; // short title; the template appends the site suffix
  description: string;
  path: string; // "/about", "" or "/" for home
  absoluteTitle?: boolean; // home: do not append suffix
  type?: "website" | "article";
};

export function pageMeta({ title, description, path, absoluteTitle, type = "website" }: PageMetaInput): Metadata {
  const p = path === "/" ? "" : path;
  const url = `${SITE_URL}${p || "/"}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${TITLE_SUFFIX}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}

const LABELS: Record<string, string> = {
  "/about": "About",
  "/beliefs": "Statement of Faith",
  "/contact": "Contact",
  "/devotional": "Daily Devotional",
  "/devotional/archive": "Devotional Archive",
  "/devotional/youth": "Youth Devotional",
  "/devotional/youth/archive": "Youth Devotional Archive",
  "/devotional/children": "Children's Devotional",
  "/devotional/children/archive": "Children's Devotional Archive",
  "/events": "Events",
  "/gallery": "Gallery",
  "/give": "Give",
  "/join-online": "Join Online",
  "/ministries": "Ministries",
  "/posts": "Posts",
  "/prayer": "Prayer Request",
  "/resources": "Resources",
  "/salvation": "Steps to Salvation",
  "/sermons": "Sermons",
  "/serve": "Serve",
  "/services": "Service Times",
  "/testimonies": "Testimonies",
  "/webcast": "DCLM Webcast",
  "/what-to-expect": "What to Expect",
};

export function breadcrumbLd(path: string, lastName?: string) {
  const parts = path.split("/").filter(Boolean);
  const items = [{ name: "Home", url: `${SITE_URL}/` }];
  let acc = "";
  parts.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLast = i === parts.length - 1;
    const name = (isLast ? lastName : undefined) ?? LABELS[acc] ?? seg;
    items.push({ name, url: `${SITE_URL}${acc}` });
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "DCLM Columbia",
  url: `${SITE_URL}/`,
  inLanguage: "en-US",
};

type ChurchForEvents = {
  name: string;
  description: string[];
  address: { line1: string; line2: string; line3: string };
  upcomingEvents: {
    title: string;
    subtitle?: string | null;
    startDatetime?: string | null;
    endDatetime?: string | null;
    flyer?: string | null;
    venue?: string | null;
  }[];
};

export function eventsLd(church: ChurchForEvents) {
  return church.upcomingEvents
      .filter((e) => e.startDatetime)
      .map((e) => ({
        "@context": "https://schema.org",
        "@type": "Event",
        name: e.title,
        startDate: e.startDatetime,
        ...(e.endDatetime ? { endDate: e.endDatetime } : {}),
        description: e.subtitle || church.description[0] || undefined,
        image: e.flyer
          ? e.flyer.startsWith("/")
            ? `${SITE_URL}${e.flyer}`
            : e.flyer
          : `${SITE_URL}/images/gallery/congregation-wide.jpg`,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        performer: {
          "@type": "PerformingGroup",
          name: church.name,
        },
        location: {
          "@type": "Place",
          name: e.venue || church.name,
          address:
            e.venue ||
            `${church.address.line1}, ${church.address.line2} ${church.address.line3}`,
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: SITE_URL,
        },
      }));
}
