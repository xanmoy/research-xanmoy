import type { Metadata } from "next"
export const siteUrl = "https://www.xanmoy.dev"
export const personId = siteUrl + "/#person"
export const siteName = "Tanmoy Ganguly"
export const defaultDescription = "Tanmoy Ganguly is a data engineering professional in Kolkata, India. Explore Python and SQL pipelines, ETL, data integration, open-source projects and academic research."
export function pageMetadata(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const url = new URL(path, siteUrl).href
  const fullTitle = title === "Tanmoy Ganguly | Data Engineer" ? title : title + " | Tanmoy Ganguly"
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, siteName, locale: "en_IN", type, images: [{ url: siteUrl + "/api/social-card?v=2", width:1200, height:630, alt:"Tanmoy Ganguly — Data Engineering portfolio" }] },
    twitter: { card:"summary_large_image", title:fullTitle, description, images:[siteUrl + "/api/social-card?v=2"], creator:"@xanmoy" }
  }
}
export function jsonLd(data: Record<string, unknown>) { return JSON.stringify(data).replace(/</g, "\\u003c") }
