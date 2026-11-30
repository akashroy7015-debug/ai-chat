import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Create your own AI girlfriend: a step-by-step guide", description: "How to design a custom AI companion on FlirtIQ, from her style and looks to her personality, voice and backstory.", alternates: { canonical: "/blog/create-your-own-ai-girlfriend" } };

const LD = "{\"@context\": \"https://schema.org\", \"@type\": \"Article\", \"headline\": \"Create your own AI girlfriend: a step-by-step guide\", \"description\": \"How to design a custom AI companion on FlirtIQ, from her style and looks to her personality, voice and backstory.\", \"author\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"publisher\": {\"@type\": \"Organization\", \"name\": \"FlirtIQ\"}, \"datePublished\": \"2026-11-30\"}";

export default function Post() {
  return (
    <main style={{ maxWidth: 760, lineHeight: 1.75 }}>
      <nav className="muted" style={{ fontSize: 13, margin: "8px 0 14px" }}><Link href="/">Home</Link> › <Link href="/blog">Blog</Link></nav>
      <h1>Create your own AI girlfriend: a step-by-step guide</h1>
      <p className="muted">How to design a custom AI companion on FlirtIQ, from her style and looks to her personality, voice and backstory.</p>
      <h2>Why build your own</h2>
      <p>Ready-made companions are fun, but designing your own means her personality, interests and story fit exactly what you enjoy talking about.</p>
      <h2>Step 1: style</h2>
      <p>Choose a photoreal or anime look. This sets how her portrait and photos are drawn.</p>
      <h2>Step 2: looks</h2>
      <p>Pick her hair, hairstyle, eye colour and build. Every character is a fictional adult created by AI.</p>
      <h2>Step 3: personality and voice</h2>
      <p>Choose a personality such as bubbly, calm, cheeky, shy, confident or mysterious, plus a voice style, her occupation and the kind of relationship you want.</p>
      <h2>Step 4: name and backstory</h2>
      <p>Give her a name, a short tagline, hobbies and a backstory. The more detail you add, the more consistent and interesting her replies become.</p>
      <h2>Start chatting</h2>
      <p>Open the Create page, save your character and say hi. She remembers what you share, and your bond grows as you chat. FlirtIQ is for adults 18+.</p>
      <div style={{ margin: "28px 0" }}><Link href="/girls" className="btn btn-gold">Meet the FlirtIQ companions →</Link></div>
      <p className="muted" style={{ fontSize: 12 }}>FlirtIQ is for adults 18+. All characters are fictional and AI-generated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
    </main>
  );
}
