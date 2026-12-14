#!/usr/bin/env python3
"""Add blog articles from a JSON spec: python3 scripts/new_blog_posts.py posts.json YYYY-MM-DD
Spec: {"slug": {"title": "...", "desc": "...", "sections": [["Heading", "Paragraph"], ...]}, ...}
Creates src/app/blog/<slug>/page.tsx, adds links to the blog index (newest first) and the sitemap."""
import json, os, sys

spec = json.load(open(sys.argv[1]))
date = sys.argv[2]
for slug, p in spec.items():
    title, desc = p["title"], p["desc"]
    os.makedirs(f"src/app/blog/{slug}", exist_ok=True)
    body = "\n".join(f"      <h2>{h}</h2>\n      <p>{t}</p>" for h, t in p["sections"])
    ld = json.dumps({"@context": "https://schema.org", "@type": "Article", "headline": title, "description": desc,
                     "author": {"@type": "Organization", "name": "FlirtIQ"},
                     "publisher": {"@type": "Organization", "name": "FlirtIQ"}, "datePublished": date})
    with open(f"src/app/blog/{slug}/page.tsx", "w") as f:
        f.write(f'''import type {{ Metadata }} from "next";
import Link from "next/link";

export const metadata: Metadata = {{ title: {json.dumps(title)}, description: {json.dumps(desc)}, alternates: {{ canonical: "/blog/{slug}" }} }};

const LD = {json.dumps(ld)};

export default function Post() {{
  return (
    <main style={{{{ maxWidth: 760, lineHeight: 1.75 }}}}>
      <nav className="muted" style={{{{ fontSize: 13, margin: "8px 0 14px" }}}}><Link href="/">Home</Link> › <Link href="/blog">Blog</Link></nav>
      <h1>{title}</h1>
      <p className="muted">{desc}</p>
{body}
      <div style={{{{ margin: "28px 0" }}}}><Link href="/girls" className="btn btn-gold">Meet the FlirtIQ companions →</Link></div>
      <p className="muted" style={{{{ fontSize: 12 }}}}>FlirtIQ is for adults 18+. All characters are fictional and AI-generated.</p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{{{ __html: LD }}}} />
    </main>
  );
}}
''')
marker = '      <ul style={{ display: "grid", gap: 18, paddingLeft: 18 }}>\n'
b = open("src/app/blog/page.tsx").read()
assert marker in b
items = "".join(f'        <li><Link href="/blog/{s}"><b>{p["title"]}</b></Link><br /><span className="muted">{p["desc"]}</span></li>\n' for s, p in spec.items())
open("src/app/blog/page.tsx", "w").write(b.replace(marker, marker + items, 1))
s = open("src/app/sitemap.ts").read()
assert '"/blog", ' in s
open("src/app/sitemap.ts", "w").write(s.replace('"/blog", ', '"/blog", ' + "".join(f'"/blog/{k}", ' for k in spec), 1))
