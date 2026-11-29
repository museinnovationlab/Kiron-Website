import type { Metadata } from "next";
import Image from "next/image";
import GlyphField from "@/components/glyph-field";
import SiteNav from "@/components/site-nav";
import ScrollStory from "@/components/scroll-story";
import Pricing from "@/components/pricing";
import GetKiron, { StoreLinks } from "@/components/get-kiron";
import SiteFooter from "@/components/site-footer";
import JsonLd from "@/components/json-ld";
import PenTitle from "@/components/pen-title";
import { TallyMarks } from "@/components/marks";
import { CONNECTIONS, FAQ, FAQ_PLACEHOLDER, GET, HERO, PRICING, PROGRAM_COUNT, SITE, WHY } from "@/content/site";

/* The home page, in Bearing's order: the glyph field, the sticky nav, the hero with three phones, the dark "why"
   band, the scroll story, the "works with" band (switching apps, Health, sharing), pricing, the download section, the
   FAQ and the footer.
   Every word and screenshot comes from content/site.ts. */

export const metadata: Metadata = { alternates: { canonical: `${SITE.url}/` } };

const price = (s: string) => s.replace(/[^0-9.]/g, "");

/* The old home page's structured data, kept and brought up to 1.2: the app, the company, and the FAQ. */
const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Kiron",
      description: SITE.description,
      url: SITE.url,
      applicationCategory: "HealthApplication",
      operatingSystem: ["iOS", "Android"],
      // Free at 0, as search engines read a free app, then Kiron's two plans
      offers: PRICING.plans.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: price(p.price),
        priceCurrency: "USD",
        description: p.summary,
      })),
      featureList: [
        "Today's workout ready, each lift's weight filled in, with a note on how Kiron chose it",
        "Programs on set days or whenever you train, with missed workouts that can move themselves",
        "Change any day's workout for time, another gym's equipment or sore muscles, with Undo",
        "Runs, rides, swims and rows in the same plan as strength work",
        "Muscle recovery that counts lifting, cardio and other apps' workouts",
        `${PROGRAM_COUNT} ready-made workout programs, strength to marathon`,
        "A program builder that designs a plan around your goals",
        "Bring the plan you already follow, as text or photos",
        "Set-by-set logging with last time's numbers, warm-up sets, supersets, reps in reserve and a plate calculator",
        "Progress charts, weekly, monthly and yearly reports, badges and streaks",
        "Workout history import from Fitbod, Strong and Hevy",
        "Apple Health and Health Connect sync",
      ],
      publisher: { "@type": "Organization", name: "Berkeley Labs LLC", url: SITE.url },
    },
    {
      "@type": "Organization",
      name: "Kiron",
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.png` },
      contactPoint: { "@type": "ContactPoint", email: SITE.email, contactType: "customer support" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={STRUCTURED} />
      <GlyphField className="field" theme="auto" cell={96} />
      <SiteNav />

      {/* ============ HERO ============ */}
      <header className="hero" id="top" data-placeholder={HERO.placeholder ? "copy" : undefined}>
        <div className="wrap">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <PenTitle as="h1" align="center" hand={HERO.hand}>
            {HERO.heading}
          </PenTitle>
          <p className="lede">{HERO.lede}</p>
          <div className="hero-cta">
            <GetKiron />
            <a className="btn btn-soft" href={HERO.secondary.href}>
              {HERO.secondary.label}
            </a>
          </div>
          <p className="hero-free">{HERO.free}</p>
          <p className="hero-story">{HERO.story}</p>
        </div>
        <div className="trio">
          {HERO.shots.map((shot, i) => (
            <div className="phone" key={shot.file} data-placeholder={shot.placeholder ? "screenshot" : undefined}>
              <Image src={`/shots/${shot.file}.png`} alt={shot.alt} width={640} height={1391} priority={i === 1} />
            </div>
          ))}
        </div>
      </header>

      {/* ============ WHY (dark) ============ */}
      <section className="band-dark" id="why" data-placeholder={WHY.placeholder ? "copy" : undefined}>
        <GlyphField className="band-field" theme="dark" cell={104} />
        <div className="wrap">
          <p className="eyebrow">{WHY.eyebrow}</p>
          <PenTitle style={{ maxWidth: "16ch" }}>{WHY.heading}</PenTitle>
          <p className="lede" style={{ marginTop: 20 }}>
            {WHY.lede}
          </p>
          <div className="problem-grid">
            {WHY.cards.map((c, i) => (
              <div className="pcard" key={c.title}>
                {/* counted the way the app counts a streak: tally marks, the fifth striking through the four */}
                <div className="count" data-pen="">
                  <TallyMarks count={i + 1} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScrollStory />

      {/* ============ WORKS WITH ============ */}
      <section className="band-green" id={CONNECTIONS.id} data-placeholder={CONNECTIONS.placeholder ? "copy" : undefined}>
        <div className="wrap sync">
          <div>
            <p className="eyebrow">{CONNECTIONS.eyebrow}</p>
            <PenTitle style={{ maxWidth: "15ch" }}>{CONNECTIONS.heading}</PenTitle>
            <p className="lede" style={{ marginTop: 20 }}>
              {CONNECTIONS.lede}
            </p>
            <div className="sync-list" style={{ marginTop: 30 }}>
              {CONNECTIONS.cards.map((c) => (
                <div className="card sync-card" key={c.title}>
                  <span className="badge badge-success">{c.label}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              className="phone"
              style={{ width: "min(76vw, 300px)" }}
              data-placeholder={CONNECTIONS.shot.placeholder ? "screenshot" : undefined}
            >
              <Image src={`/shots/${CONNECTIONS.shot.file}.png`} alt={CONNECTIONS.shot.alt} width={640} height={1391} />
            </div>
          </div>
        </div>
      </section>

      <Pricing />

      {/* ============ GET KIRON ============ */}
      <section className="band-red" id="get" data-placeholder={GET.placeholder ? "copy" : undefined}>
        <div className="wrap" style={{ textAlign: "center" }}>
          <p className="eyebrow">{GET.eyebrow}</p>
          <PenTitle align="center" style={{ maxWidth: "18ch" }}>
            {GET.heading}
          </PenTitle>
          <p className="lede" style={{ margin: "18px auto 28px" }}>
            {GET.lede}
          </p>
          <StoreLinks />
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section id="faq" data-placeholder={FAQ_PLACEHOLDER ? "copy" : undefined}>
        <div className="wrap">
          <p className="eyebrow" style={{ textAlign: "center" }}>
            FAQ
          </p>
          <PenTitle align="center">Common questions.</PenTitle>
          <div className="card faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}
