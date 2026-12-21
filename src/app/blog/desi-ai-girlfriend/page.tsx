import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Desi AI girlfriend: a companion who gets your culture", description: "Chat with South Asian AI companions who understand chai breaks, Bollywood and family life, and reply in Hindi, Hinglish or English.", alternates: { canonical: "/blog/desi-ai-girlfriend" } };

const LD = "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"Desi AI girlfriend: a companion who gets your culture\", \"description\": \"Chat with South Asian AI companions who understand chai breaks, Bollywood and family life, and reply in Hindi, Hinglish or English.\", \"author\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"datePublished\": \"2026-12-21\"}";

export default function Post() {
  return (
    <main style={{ maxWidth: 760, lineHeight: 1.75 }}>
      <nav className="muted" style={{ fontSize: 13, margin: "8px 0 14px" }}><Link href="/">Home</Link> › <Link href="/blog">Blog</Link></nav>
      <h1>Desi AI girlfriend: a companion who gets your culture</h1>
      <p className="muted">Chat with South Asian AI companions who understand chai breaks, Bollywood and family life, and reply in Hindi, Hinglish or English.</p>
      <h2>Why culture matters in a chat</h2>
      <p>Small things make a conversation feel like home: a joke about relatives, a favourite street food, or a song from your childhood. A companion who gets those references feels closer.</p>
      <h2>Meet desi companions on FlirtIQ</h2>
      <p>FlirtIQ includes South Asian companions such as Priya, a warm ER nurse who loves gardening and baking. Browse the companions to find one whose personality suits you.</p>
      <h2>Hindi, Hinglish or English</h2>
      <p>Type the way you talk. Your companion replies naturally in Hindi, Hinglish or English and follows your lead if you switch mid-chat.</p>
      <h2>Create your own</h2>
      <p>On the Create page you can choose a South Asian look, then pick her personality, voice, job, hobbies and backstory, from a Mumbai designer to a Delhi college professor.</p>
      <h2>Fair pricing in rupees</h2>
      <p>Users in India see prices in rupees. You get 10 free messages after signing up, and Premium plans never renew automatically.</p>
      <h2>Fictional and 18+</h2>
      <p>Every FlirtIQ character is a fictional adult created by AI. Chats stay flirty but non-explicit, and the app is for users 18+.</p>
      <div style={{ margin: "28px 0" }}><Link href="/girls" className="btn btn-gold">Meet the FlirtIQ companions →</Link></div>
      <p className="muted" style={{ fontSize: 12 }}>FlirtIQ is for adults 18+. All characters are fictional and AI-generated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
    </main>
  );
}
