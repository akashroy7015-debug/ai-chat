import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "AI companion personality types: which one suits you?", description: "A guide to AI companion personalities on FlirtIQ, from bubbly and cheeky to calm, shy and mysterious, and how to pick the right match.", alternates: { canonical: "/blog/ai-companion-personality-types" } };

const LD = "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"AI companion personality types: which one suits you?\", \"description\": \"A guide to AI companion personalities on FlirtIQ, from bubbly and cheeky to calm, shy and mysterious, and how to pick the right match.\", \"author\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"datePublished\": \"2026-12-28\"}";

export default function Post() {
  return (
    <main style={{ maxWidth: 760, lineHeight: 1.75 }}>
      <nav className="muted" style={{ fontSize: 13, margin: "8px 0 14px" }}><Link href="/">Home</Link> › <Link href="/blog">Blog</Link></nav>
      <h1>AI companion personality types: which one suits you?</h1>
      <p className="muted">A guide to AI companion personalities on FlirtIQ, from bubbly and cheeky to calm, shy and mysterious, and how to pick the right match.</p>
      <h2>Why personality matters</h2>
      <p>Looks catch your eye, but personality decides whether you keep chatting. It shapes her humour, how she flirts and how she responds when you open up.</p>
      <h2>Bubbly, cheeky and adventurous</h2>
      <p>These companions bring the energy: jokes, teasing and spontaneous ideas. Great if you want light, playful chats.</p>
      <h2>Calm, nurturing and shy</h2>
      <p>Softer personalities listen more and comfort you after a long day. A shy companion slowly opens up as your bond grows.</p>
      <h2>Confident, intellectual and mysterious</h2>
      <p>Expect strong opinions, deep questions and a little intrigue. Good if you like debates, books or a slow-burn story.</p>
      <h2>How to pick</h2>
      <p>Think about why you are chatting: to relax, to laugh, or to talk about ideas. Try two very different personalities for a few messages each and see which one you look forward to.</p>
      <h2>Build your own mix</h2>
      <p>On the Create page you choose her personality, voice, job and backstory. Every FlirtIQ character is a fictional adult, and the app is for users 18+.</p>
      <div style={{ margin: "28px 0" }}><Link href="/girls" className="btn btn-gold">Meet the FlirtIQ companions →</Link></div>
      <p className="muted" style={{ fontSize: 12 }}>FlirtIQ is for adults 18+. All characters are fictional and AI-generated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
    </main>
  );
}
