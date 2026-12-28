import type { MetadataRoute } from "next";
import { listFeatured } from "@/lib/characters/featured";

const BASE = "https://flirtiq.online";
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/girls", "/ai-girlfriend-app", "/ai-girlfriend-india", "/replika-alternative", "/blog", "/blog/ai-girlfriend-no-sign-up", "/blog/ai-companion-personality-types", "/blog/desi-ai-girlfriend", "/blog/ai-companion-holidays-alone", "/blog/ai-companion-vs-dating-apps", "/blog/ai-girlfriend-for-introverts", "/blog/anime-ai-girlfriend", "/blog/ai-girlfriend-conversation-starters", "/blog/create-your-own-ai-girlfriend", "/blog/is-an-ai-girlfriend-worth-paying-for", "/blog/ai-girlfriend-chat-online", "/blog/practice-texting-with-ai", "/blog/candy-ai-alternative", "/blog/ai-girlfriend-roleplay-ideas", "/blog/ai-companion-app-with-voice", "/blog/virtual-girlfriend-app", "/blog/ai-girlfriend-free", "/blog/ai-girlfriend-that-remembers-you", "/blog/talk-to-ai-girlfriend-in-hindi", "/blog/is-an-ai-girlfriend-app-safe", "/blog/best-ai-girlfriend-apps", "/blog/how-to-talk-to-an-ai-girlfriend", "/blog/ai-companion-for-loneliness", "/blog/character-ai-alternative", "/premium", "/discover", "/swipe", "/terms", "/privacy", "/refund", "/contact", "/grievance"];
  const girls = listFeatured().filter((c) => c.gender === "female").map((c) => `/girls/${c.id}`);
  return [...pages, ...girls].map((p) => ({ url: `${BASE}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : p.startsWith("/girls") || p.includes("-") ? 0.8 : 0.5 }));
}
