import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Leaf,
  Shield,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type SkinConcern = {
  title: string;
  slug: string;
  description: string;
  icon: React.ReactNode;
};

type Brand = {
  name: string;
  region: "Korea" | "Japan";
  note: string;
};

type Routine = {
  title: string;
  slug: string;
  for: string;
  steps: string[];
};

const concerns: SkinConcern[] = [
  {
    title: "Acne & breakouts",
    slug: "acne-breakouts",
    description:
      "Calm active congestion without stripping the barrier. Focus: gentle cleansing + targeted treatment.",
    icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Sensitive skin",
    slug: "sensitive-skin",
    description:
      "Lower irritation risk with fewer variables, barrier-first actives, and fragrance-free options.",
    icon: <Leaf className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Barrier repair",
    slug: "barrier-repair",
    description:
      "Rebuild comfort and resilience with ceramides, fatty acids, and humectants that hold water well.",
    icon: <Shield className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Hyperpigmentation",
    slug: "hyperpigmentation",
    description:
      "Brighten uneven tone thoughtfully. Focus: melanin-safe actives, consistent SPF, and patience.",
    icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  },
  {
    title: "Glow & texture",
    slug: "glow-texture",
    description:
      "Smooth surface texture and restore clarity with controlled exfoliation and steady hydration.",
    icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  },
];

const brands: Brand[] = [
  {
    name: "Hada Labo",
    region: "Japan",
    note: "Hydration fundamentals. Simple formulas built around humectants and skin comfort.",
  },
  {
    name: "Anua",
    region: "Korea",
    note: "Minimal, soothing routines. Known for gentle toners and calming daily essentials.",
  },
  {
    name: "Beauty of Joseon",
    region: "Korea",
    note: "Modern hanbang-inspired care with elegant textures and barrier-friendly actives.",
  },
  {
    name: "SKIN1004",
    region: "Korea",
    note: "Sensitive-skin favorites, centella-forward formulas, and clean, light textures.",
  },
  {
    name: "Curel",
    region: "Japan",
    note: "Barrier-first care. Ceramide-focused options for dryness and reactivity.",
  },
  {
    name: "Rohto Mentholatum",
    region: "Japan",
    note: "Clinically minded staples. High-performance sunscreens and well-engineered treatments.",
  },
  {
    name: "Round Lab",
    region: "Korea",
    note: "Comforting hydration with a clean finish. Great for daily layers without heaviness.",
  },
  {
    name: "Kracie",
    region: "Japan",
    note: "Quiet innovation. Cleansers and masks that respect the skin barrier.",
  },
];

const routines: Routine[] = [
  {
    title: "Calm & Clear",
    slug: "calm-clear",
    for: "Breakout-prone skin that needs clarity without dehydration.",
    steps: ["Cleanser", "Treatment", "Moisturizer", "SPF"],
  },
  {
    title: "Barrier Reset",
    slug: "barrier-reset",
    for: "Tightness, flaking, or sensitivity from over-exfoliation or stress.",
    steps: ["Cleanser", "Treatment", "Moisturizer", "SPF"],
  },
  {
    title: "Even Tone",
    slug: "even-tone",
    for: "Uneven tone and post-blemish marks, approached steadily and safely.",
    steps: ["Cleanser", "Treatment", "Moisturizer", "SPF"],
  },
];

const editorials = [
  {
    title: "Ingredient guide: Centella Asiatica",
    slug: "centella-guide",
    description:
      "What it is, what it does, and when it makes sense in a routine. Calm, not hype.",
  },
  {
    title: "Asian vs Western skincare: a practical difference",
    slug: "asian-vs-western",
    description:
      "Formulation philosophy, layering, and why barrier focus changes outcomes over time.",
  },
  {
    title: "Common skincare mistakes (and quiet fixes)",
    slug: "common-mistakes",
    description:
      "Over-cleansing, too many actives, inconsistent SPF. Simple adjustments with real impact.",
  },
];

function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="ds-container">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <a className="group inline-flex items-baseline gap-2" data-testid="link-home">
                <span className="font-serif text-lg tracking-tight text-foreground" data-testid="text-brand">
                  Dear Skin
                </span>
                <span className="text-xs text-muted-foreground">Curated</span>
              </a>
            </Link>
          </div>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            <Link href="/routines">
              <a
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-routines"
              >
                Routines
              </a>
            </Link>
            <Link href="/education">
              <a
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-education"
              >
                Education
              </a>
            </Link>
            <Link href="/about">
              <a
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                data-testid="link-about"
              >
                About
              </a>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              className="hidden sm:inline-flex"
              data-testid="button-open-education"
              asChild
            >
              <Link href="/education">
                <a data-testid="link-open-education">Read the guides</a>
              </Link>
            </Button>
            <Button data-testid="button-shop" asChild>
              <Link href="/products/dear-skin-starter-set">
                <a className="inline-flex items-center gap-2" data-testid="link-shop">
                  Shop
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="ds-container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-serif text-base" data-testid="text-footer-brand">
              Dear Skin
            </div>
            <p className="mt-2 text-sm text-muted-foreground" data-testid="text-footer-note">
              A curated skincare boutique focused on compatibility, formulation, and quiet performance.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6 md:col-span-2">
            <div>
              <div className="text-sm font-medium" data-testid="text-footer-section-shop">
                Explore
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/routines">
                    <a className="ds-link" data-testid="link-footer-routines">
                      Routines
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/education">
                    <a className="ds-link" data-testid="link-footer-education">
                      Education
                    </a>
                  </Link>
                </li>
                <li>
                  <Link href="/about">
                    <a className="ds-link" data-testid="link-footer-about">
                      About
                    </a>
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-medium" data-testid="text-footer-section-trust">
                Standards
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2" data-testid="text-footer-standard-0">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Original products, direct sourcing
                </li>
                <li className="flex items-center gap-2" data-testid="text-footer-standard-1">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Expert selection, clear guidance
                </li>
                <li className="flex items-center gap-2" data-testid="text-footer-standard-2">
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  Calm tone, no pressure
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 text-xs text-muted-foreground" data-testid="text-footer-disclaimer">
          This is a prototype experience. Product details and availability are placeholders for design review.
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh bg-background">
      <TopNav />

      <main>
        <section className="ds-surface ds-grain border-b">
          <div className="ds-container py-14 sm:py-18 lg:py-24">
            <div className="grid items-start gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Badge
                  variant="secondary"
                  className="border border-border/60 bg-background/70"
                  data-testid="badge-positioning"
                >
                  Curated Korean + Japanese skincare
                </Badge>

                <h1
                  className="mt-5 font-serif text-4xl leading-[1.07] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                  data-testid="text-hero-headline"
                >
                  Asian skincare, curated with intention.
                </h1>
                <p
                  className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
                  data-testid="text-hero-subtext"
                >
                  A selective edit of Korean and Japanese skincare, chosen for performance, formulation, and skin
                  compatibility.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button size="lg" data-testid="button-hero-shop" asChild>
                    <Link href="/products/dear-skin-starter-set">
                      <a className="inline-flex items-center gap-2" data-testid="link-hero-shop">
                        Explore the edit
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    className="border border-border/60 bg-background/80"
                    data-testid="button-hero-routines"
                    asChild
                  >
                    <Link href="/routines">
                      <a className="inline-flex items-center gap-2" data-testid="link-hero-routines">
                        Browse routines
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </Link>
                  </Button>
                </div>

                <div className="mt-8 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
                  {["Barrier-first curation", "Transparent routines", "Authenticity standards"].map((t, i) => (
                    <div
                      key={t}
                      className="rounded-xl border bg-background/70 p-4 shadow-sm"
                      data-testid={`card-hero-pillar-${i}`}
                    >
                      <div className="text-sm font-medium text-foreground">{t}</div>
                      <div className="mt-1 text-xs text-muted-foreground">Designed for daily consistency.</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border bg-background/70 p-5 shadow-md" data-testid="card-hero-panel">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground" data-testid="text-hero-panel-label">
                        Todays focus
                      </div>
                      <div className="mt-1 font-serif text-2xl tracking-tight" data-testid="text-hero-panel-title">
                        A routine you can keep.
                      </div>
                    </div>
                    <BookOpen className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                  </div>

                  <div className="mt-5 space-y-4">
                    {["Cleanser", "Treatment", "Moisturizer", "SPF"].map((step, idx) => (
                      <div
                        key={step}
                        className="flex items-center justify-between rounded-xl border bg-background/60 px-4 py-3"
                        data-testid={`row-hero-step-${idx}`}
                      >
                        <div className="text-sm text-foreground">{step}</div>
                        <div className="text-xs text-muted-foreground">Suggested options inside</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Button
                      className="w-full"
                      variant="secondary"
                      data-testid="button-hero-panel-open"
                      asChild
                    >
                      <Link href="/routines/barrier-reset">
                        <a className="inline-flex items-center justify-center gap-2" data-testid="link-hero-panel-open">
                          View a featured routine
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Link>
                    </Button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  {["Korea", "Japan"].map((t, i) => (
                    <div
                      key={t}
                      className="rounded-2xl border bg-background/70 p-4 shadow-sm"
                      data-testid={`card-hero-region-${i}`}
                    >
                      <div className="text-xs text-muted-foreground">Focus</div>
                      <div className="mt-1 text-sm font-medium">{t}</div>
                      <div className="mt-2 text-xs text-muted-foreground">Performance, texture, and barrier respect.</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="ds-container py-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-2xl tracking-tight" data-testid="text-why-title">
                  Why Asian skincare
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-why-body">
                  The best Korean and Japanese skincare tends to be quietly systematic: barrier-first formulations,
                  refined textures that encourage daily consistency, and meaningful innovation in delivery and sunscreen
                  technology. Dear Skin curates with compatibility in mindbecause performance depends on what you can
                  actually keep using.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="ds-grid sm:grid-cols-3">
                  {[
                    {
                      title: "Formulation discipline",
                      body: "Balanced actives, elegant textures, fewer unnecessary irritants.",
                      icon: <Shield className="h-4 w-4" aria-hidden="true" />,
                    },
                    {
                      title: "Barrier focus",
                      body: "Hydration + lipids first. Strong barrier, better tolerance.",
                      icon: <Leaf className="h-4 w-4" aria-hidden="true" />,
                    },
                    {
                      title: "Practical innovation",
                      body: "Delivery systems and sunscreens designed for real wear.",
                      icon: <Sparkles className="h-4 w-4" aria-hidden="true" />,
                    },
                  ].map((f, i) => (
                    <Card
                      key={f.title}
                      className="rounded-2xl border bg-background p-5 shadow-sm"
                      data-testid={`card-why-${i}`}
                    >
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span className="text-muted-foreground">{f.icon}</span>
                        <span>{f.title}</span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{f.body}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="ds-container py-14">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl tracking-tight" data-testid="text-concerns-title">
                  Shop by skin concern
                </h2>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-concerns-subtitle">
                  A starting point, not a rabbit hole. Each edit prioritizes compatibility and routine fit.
                </p>
              </div>
              <Link href="/education">
                <a
                  className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors md:inline-flex"
                  data-testid="link-concerns-education"
                >
                  Learn how we choose
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Link>
            </div>

            <div className="mt-8 ds-grid sm:grid-cols-2 lg:grid-cols-3">
              {concerns.map((c) => (
                <Link key={c.slug} href={`/products/${c.slug}`}>
                  <a
                    className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                    data-testid={`card-concern-${c.slug}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span className="text-muted-foreground">{c.icon}</span>
                        <span>{c.title}</span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">{c.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {["Routine fit", "Gentle actives", "Barrier support"].map((t, i) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="border border-border/60 bg-background"
                          data-testid={`badge-concern-${c.slug}-${i}`}
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="ds-container py-14">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-brands-title">
              Curated brands
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground" data-testid="text-brands-subtitle">
              Six to eight brands at a time. We keep the edit tight so recommendations stay coherent and routines stay
              simple.
            </p>

            <div className="mt-8 ds-grid sm:grid-cols-2 lg:grid-cols-4">
              {brands.slice(0, 8).map((b, i) => (
                <Card
                  key={b.name}
                  className="rounded-2xl border bg-background p-6 shadow-sm"
                  data-testid={`card-brand-${i}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-medium" data-testid={`text-brand-name-${i}`}>
                        {b.name}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-brand-region-${i}`}>
                        {b.region}
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className="border border-border/60 bg-background"
                      data-testid={`badge-brand-${i}`}
                    >
                      {b.region}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground" data-testid={`text-brand-note-${i}`}>
                    {b.note}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="ds-container py-14">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl tracking-tight" data-testid="text-routines-title">
                  Featured routines
                </h2>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-routines-subtitle">
                  Systems, not hauls. Each routine is a clean sequence with a reason behind every step.
                </p>
              </div>
              <Link href="/routines">
                <a
                  className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors md:inline-flex"
                  data-testid="link-routines-all"
                >
                  View all routines
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Link>
            </div>

            <div className="mt-8 ds-grid lg:grid-cols-3">
              {routines.map((r, i) => (
                <Card
                  key={r.slug}
                  className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:shadow-md"
                  data-testid={`card-routine-${r.slug}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-serif text-xl tracking-tight" data-testid={`text-routine-title-${i}`}>
                        {r.title}
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground" data-testid={`text-routine-for-${i}`}>
                        {r.for}
                      </p>
                    </div>
                    <div
                      className="rounded-xl border bg-background/70 px-3 py-2 text-xs text-muted-foreground"
                      data-testid={`badge-routine-steps-${i}`}
                    >
                      4 steps
                    </div>
                  </div>

                  <div className="mt-5 grid gap-2">
                    {r.steps.map((s, idx) => (
                      <div
                        key={s}
                        className="flex items-center justify-between rounded-xl border bg-background/60 px-4 py-3"
                        data-testid={`row-routine-${r.slug}-${idx}`}
                      >
                        <div className="text-sm text-foreground">{s}</div>
                        <div className="text-xs text-muted-foreground">Recommended options</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Button
                      className="w-full"
                      variant="secondary"
                      data-testid={`button-open-routine-${r.slug}`}
                      asChild
                    >
                      <Link href={`/routines/${r.slug}`}>
                        <a
                          className="inline-flex items-center justify-center gap-2"
                          data-testid={`link-open-routine-home-${r.slug}`}
                        >
                          View routine
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b">
          <div className="ds-container py-14">
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="font-serif text-2xl tracking-tight" data-testid="text-education-title">
                  Editorial / education
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground" data-testid="text-education-subtitle">
                  Educational notes to help you choose welland simplify the rest.
                </p>
              </div>
              <Link href="/education">
                <a
                  className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors md:inline-flex"
                  data-testid="link-education-all"
                >
                  All guides
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Link>
            </div>

            <div className="mt-8 ds-grid lg:grid-cols-3">
              {editorials.map((e, i) => (
                <Link key={e.slug} href={`/education/${e.slug}`}>
                  <a
                    className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:shadow-md"
                    data-testid={`card-editorial-${e.slug}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="font-serif text-xl tracking-tight" data-testid={`text-editorial-title-${i}`}>
                        {e.title}
                      </div>
                      <ChevronRight
                        className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground" data-testid={`text-editorial-desc-${i}`}>
                      {e.description}
                    </p>
                  </a>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="ds-container py-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-2xl tracking-tight" data-testid="text-trust-title">
                  Trust & authenticity
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-trust-body">
                  Dear Skin is not a marketplace. We keep the assortment small, source carefully, and build routines like
                  an editor: intentionally and with context. Youll see what a product does, why it exists, and where it
                  fitswithout sales pressure.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="ds-grid sm:grid-cols-2">
                  {[
                    {
                      title: "Original products",
                      body: "Direct sourcing and careful supply chains. No grey market ambiguity.",
                    },
                    {
                      title: "Expert selection",
                      body: "Chosen for formulation quality, routine compatibility, and real-world tolerance.",
                    },
                    {
                      title: "Education-first",
                      body: "Guides and routines explain the why, so choices feel straightforward.",
                    },
                    {
                      title: "No hype",
                      body: "Calm, clinical language. We describe what a product isnot who it makes you.",
                    },
                  ].map((t, i) => (
                    <Card
                      key={t.title}
                      className="rounded-2xl border bg-background p-6 shadow-sm"
                      data-testid={`card-trust-${i}`}
                    >
                      <div className="text-sm font-medium">{t.title}</div>
                      <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
