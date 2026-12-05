import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { brand } from "@/lib/settings";
import {
  APP_NAME,
  APP_TAGLINE,
  CAMERA_LINE,
  FOAM_NOTE,
  IN_NOTE,
  KITCHEN_TITLE,
  KITCHEN_TOOL,
  KITCHEN_WORD,
  NOT_IN_NOTE,
  STILL_NOTE,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: `${APP_NAME} — ${APP_TAGLINE}` },
  description: `${CAMERA_LINE} The kitchen card expects the word foam. LAB_WORD files one of two sentences.`,
};

export default async function HomePage() {
  const [desk, posts, kitchen] = await Promise.all([
    brand(),
    prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
      select: { slug: true, title: true, excerpt: true },
    }),
    prisma.card.findFirst({
      where: { kitchen: true },
      include: {
        notes: {
          orderBy: { createdAt: "asc" },
          include: { filings: { orderBy: { createdAt: "desc" }, take: 1 } },
        },
      },
    }),
  ]);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: APP_NAME,
    applicationCategory: "EducationalApplication",
    description: `${APP_TAGLINE} ${CAMERA_LINE}`,
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  };

  return (
    <div className="wrap section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero grid-2">
        <div>
          <p className="kicker">White bench, blue tape</p>
          <h1>{APP_TAGLINE}</h1>
          <p className="lede">
            A learner ticks the ordered steps, then types what they saw. {CAMERA_LINE} The job LAB_WORD looks for one expected word and files a sentence.
          </p>
          <p className="lede">
            wordEnabled is {desk.wordEnabled ? "on" : "off"} for this install.
          </p>
          <div className="btn-row">
            <Link className="btn" href="/kitchen">Read the kitchen card</Link>
            <Link className="btn btn-secondary" href="/login">Open the desk</Link>
          </div>
        </div>
        <article className="index-card">
          <div className="tape-strip" aria-hidden="true" />
          <div className="index-body stack">
            <p className="tool-name">Tool word · {KITCHEN_TOOL}</p>
            <h2>{KITCHEN_TITLE}</h2>
            <p>Expected word <strong>{KITCHEN_WORD}</strong></p>
            <p className="muted">{CAMERA_LINE}</p>
          </div>
        </article>
      </section>

      <section className="section grid-2">
        <article className="sentence">
          <p className="muted">{FOAM_NOTE}</p>
          <strong>{IN_NOTE}</strong>
        </article>
        <article className="sentence">
          <p className="muted">{STILL_NOTE}</p>
          <strong>{NOT_IN_NOTE}</strong>
        </article>
      </section>

      <section className="grid-3">
        <article className="card">
          <h2>Four fields</h2>
          <p>A card has a title, a tool word, ordered steps, and one expected word. Nothing else is required to store it.</p>
        </article>
        <article className="card">
          <h2>Ticks, then a note</h2>
          <p>The learner marks each step and writes an observation in their own words. The desk keeps that text.</p>
        </article>
        <article className="card">
          <h2>A whole word</h2>
          <p>LAB_WORD files the in-note sentence only when the expected word stands alone. A longer word that merely contains those letters does not count.</p>
        </article>
      </section>

      <section className="section">
        <p className="kicker">Stored kitchen card</p>
        <h2>What the desk is holding</h2>
        {kitchen ? (
          <div className="stack" style={{ marginTop: "0.8rem" }}>
            <p>
              {kitchen.title}. Tool word {kitchen.toolWord}. Expected word {kitchen.expectedWord}.
            </p>
            {kitchen.notes.map((note) => (
              <article className="sentence" key={note.id}>
                <p>{note.body}</p>
                <strong>{note.filings[0]?.line ?? "Waiting for LAB_WORD."}</strong>
              </article>
            ))}
          </div>
        ) : (
          <p className="lede">The kitchen card appears after the desk is seeded.</p>
        )}
      </section>

      <section>
        <p className="kicker">Journal</p>
        <h2>From the bench</h2>
        <div className="grid-3" style={{ marginTop: "0.8rem" }}>
          {posts.map((post) => (
            <article className="card" key={post.slug}>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
