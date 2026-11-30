import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Is an AI girlfriend app worth paying for?", description: "An honest look at what you get from free and paid AI companion plans, how credits work, and how to decide if Premium is worth it for you.", alternates: { canonical: "/blog/is-an-ai-girlfriend-worth-paying-for" } };

const LD = "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"Is an AI girlfriend app worth paying for?\", \"description\": \"An honest look at what you get from free and paid AI companion plans, how credits work, and how to decide if Premium is worth it for you.\", \"author\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"datePublished\": \"2026-11-30\"}";

export default function Post() {
  return (
    <main style={{ maxWidth: 760, lineHeight: 1.75 }}>
      <nav className="muted" style={{ fontSize: 13, margin: "8px 0 14px" }}><Link href="/">Home</Link> › <Link href="/blog">Blog</Link></nav>
      <h1>Is an AI girlfriend app worth paying for?</h1>
      <p className="muted">An honest look at what you get from free and paid AI companion plans, how credits work, and how to decide if Premium is worth it for you.</p>
      <h2>Start free first</h2>
      <p>Any good companion app should let you try before paying. On FlirtIQ you get 10 free messages after signing up, enough to see if a companion clicks with you.</p>
      <h2>What paying adds</h2>
      <p>FlirtIQ Premium includes monthly credits for chatting, voice notes and private photo galleries. A chat message uses 1 credit, a voice note 5 and a photo 20.</p>
      <h2>How the plans compare</h2>
      <p>Plans run for 1, 3 or 12 months. Longer plans cost less per month: about $12.99 for one month, $26.99 for three months and $46.99 for a year (₹999, ₹2,097 and ₹3,588 in India).</p>
      <h2>No auto-renew</h2>
      <p>FlirtIQ plans never renew automatically, so you will not be charged again unless you choose to buy. Premium members can add extra credit packs if they run out.</p>
      <h2>Is it worth it for you?</h2>
      <p>If you chat most days and enjoy voice notes and photos, Premium is good value. If you chat occasionally, using your free messages and buying a plan later is fine too.</p>
      <h2>Spend sensibly</h2>
      <p>Set yourself a monthly budget, like any entertainment. An AI companion is a fictional character for fun, not a replacement for real relationships.</p>
      <div style={{ margin: "28px 0" }}><Link href="/girls" className="btn btn-gold">Meet the FlirtIQ companions →</Link></div>
      <p className="muted" style={{ fontSize: 12 }}>FlirtIQ is for adults 18+. All characters are fictional and AI-generated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
    </main>
  );
}
