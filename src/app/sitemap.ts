import { MetadataRoute } from "next";

const BASE_URL = "https://www.eventsatartistry.com";
// Date each page last changed. Edit by hand when the content changes.
const UPDATED = new Date("2026-11-23");
const REFRESHED = new Date("2026-12-14");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, lastModified: REFRESHED, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/events`, lastModified: REFRESHED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE_URL}/events/weddings`, lastModified: REFRESHED, changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE_URL}/events/weddings/small-weddings`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/weddings/outdoor-garden-weddings`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/corporate`, lastModified: REFRESHED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/events/corporate/holiday-parties`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/social`, lastModified: REFRESHED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/events/social/bar-bat-mitzvah`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/social/sweet-16`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/social/bridal-baby-showers`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/events/celebrate-life`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tardis-catering`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/faq`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about/location`, lastModified: REFRESHED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tardis-cafe`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/about/history`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE_URL}/fidi`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/about/site-map`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.5 },
  ];
}
