import { Link, useRoute } from "wouter";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Product = {
  name: string;
  slug: string;
  type: string;
  note: string;
};

type Routine = {
  title: string;
  slug: string;
  who: string;
  overview: string;
  steps: Array<{
    step: "Cleanser" | "Treatment" | "Moisturizer" | "SPF";
    why: string;
    products: Product[];
  }>;
};

const routines: Routine[] = [
  {
    title: "Calm & Clear",
    slug: "calm-clear",
    who: "Breakout-prone skin that still gets tight, flaky, or reactive when over-treated.",
    overview:
      "Clarity comes from consistency. This routine uses a gentle base with a focused treatment step, so you can reduce congestion without destabilizing your barrier.",
    steps: [
      {
        step: "Cleanser",
        why: "Clean without squeak. A low-irritation cleanse helps keep inflammation quieter and reduces the urge to over-exfoliate.",
        products: [
          {
            name: "Round Lab 1025 Dokdo Cleanser",
            slug: "round-lab-dokdo-cleanser",
            type: "Gentle gel cleanser",
            note: "Low foam, non-stripping. Works well as a daily baseline.",
          },
          {
            name: "Kracie Naive Foam Cleanser",
            slug: "kracie-naive-cleanser",
            type: "Soft foam",
            note: "Simple cleanse with a comfortable finish.",
          },
        ],
      },
      {
        step: "Treatment",
        why: "Choose one well-tolerated active and keep the cadence predictable. Most results come from what you can repeat.",
        products: [
          {
            name: "Rohto Melano CC Essence",
            slug: "rohto-melano-cc-essence",
            type: "Vitamin C derivative",
            note: "A focused option for post-blemish marks and overall clarity.",
          },
          {
            name: "Beauty of Joseon Calming Serum",
            slug: "boj-calming-serum",
            type: "Soothing serum",
            note: "Supportive, barrier-friendly, and easy to layer.",
          },
        ],
      },
      {
        step: "Moisturizer",
        why: "Support the barrier so treatments stay tolerable. When skin is comfortable, it behaves better.",
        products: [
          {
            name: "Curel Intensive Moisture Cream",
            slug: "curel-intensive-cream",
            type: "Ceramide-focused cream",
            note: "A reliable buffer for reactive or dry patches.",
          },
          {
            name: "Anua Heartleaf 70 Cream",
            slug: "anua-heartleaf-cream",
            type: "Light cream",
            note: "Comfort without heaviness; good for combination skin.",
          },
        ],
      },
      {
        step: "SPF",
        why: "Without daily sunscreen, post-blemish marks linger longer and barrier recovery stalls. This step protects your progress.",
        products: [
          {
            name: "Beauty of Joseon Relief Sun",
            slug: "boj-relief-sun",
            type: "Daily SPF",
            note: "Comfortable, easy texture that makes consistency easier.",
          },
          {
            name: "Rohto Skin Aqua UV",
            slug: "rohto-skin-aqua-uv",
            type: "Lightweight SPF",
            note: "A practical option for reapplication.",
          },
        ],
      },
    ],
  },
  {
    title: "Barrier Reset",
    slug: "barrier-reset",
    who: "Skin that feels tight, reactive, or sensitized from stress, weather, or too many actives.",
    overview:
      "This is a simplified routine designed to remove friction. Gentle cleansing, calming hydration, a supportive moisturizer, then daily SPF. The goal is comfort first.",
    steps: [
      {
        step: "Cleanser",
        why: "A gentle cleanser reduces cumulative irritation and helps you tolerate the rest of your routine again.",
        products: [
          {
            name: "Round Lab 1025 Dokdo Cleanser",
            slug: "round-lab-dokdo-cleanser",
            type: "Gentle gel cleanser",
            note: "A dependable baseline for sensitive or dehydrated skin.",
          },
          {
            name: "Curel Foaming Facial Wash",
            slug: "curel-foaming-wash",
            type: "Barrier-minded cleanser",
            note: "Soft foam, comfortable finish.",
          },
        ],
      },
      {
        step: "Treatment",
        why: "This step is about soothing hydration, not actives. Think humectants and calming ingredients.",
        products: [
          {
            name: "Hada Labo Gokujyun Lotion",
            slug: "hada-labo-gokujyun-lotion",
            type: "Hydrating essence-lotion",
            note: "Layerable hydration to reduce tightness.",
          },
          {
            name: "SKIN1004 Centella Ampoule",
            slug: "skin1004-centella-ampoule",
            type: "Soothing ampoule",
            note: "Minimal, calming, easy to tolerate.",
          },
        ],
      },
      {
        step: "Moisturizer",
        why: "A good moisturizer reduces water loss and restores a sense of comfort. This is where the barrier gets support.",
        products: [
          {
            name: "Curel Intensive Moisture Cream",
            slug: "curel-intensive-cream",
            type: "Ceramide-focused cream",
            note: "A strong option for dryness and reactivity.",
          },
          {
            name: "Anua Heartleaf 70 Cream",
            slug: "anua-heartleaf-cream",
            type: "Light cream",
            note: "Comfortable layer for combination skin.",
          },
        ],
      },
      {
        step: "SPF",
        why: "When your barrier is fragile, UV exposure compounds inflammation. SPF protects recovery.",
        products: [
          {
            name: "Beauty of Joseon Relief Sun",
            slug: "boj-relief-sun",
            type: "Daily SPF",
            note: "Comfortable enough to wear every day.",
          },
          {
            name: "Rohto Skin Aqua UV",
            slug: "rohto-skin-aqua-uv",
            type: "Lightweight SPF",
            note: "Good for reapplication and humid climates.",
          },
        ],
      },
    ],
  },
  {
    title: "Even Tone",
    slug: "even-tone",
    who: "Uneven tone and post-blemish marks, approached steadily and with low irritation risk.",
    overview:
      "Tone improves with small, repeated choices: consistent sunscreen, a supportive base, and a brightening treatment that you tolerate well.",
    steps: [
      {
        step: "Cleanser",
        why: "Keep cleansing gentle so treatment steps remain tolerable and you don\u2019t trigger rebound sensitivity.",
        products: [
          {
            name: "Kracie Naive Foam Cleanser",
            slug: "kracie-naive-cleanser",
            type: "Soft foam",
            note: "Comfortable finish for daily use.",
          },
          {
            name: "Round Lab 1025 Dokdo Cleanser",
            slug: "round-lab-dokdo-cleanser",
            type: "Gentle gel cleanser",
            note: "Reliable baseline.",
          },
        ],
      },
      {
        step: "Treatment",
        why: "Brightening works best when irritation stays low. Think: stable vitamin C derivatives, niacinamide, and consistent cadence.",
        products: [
          {
            name: "Rohto Melano CC Essence",
            slug: "rohto-melano-cc-essence",
            type: "Vitamin C derivative",
            note: "Focused tone support and clarity.",
          },
          {
            name: "Beauty of Joseon Glow Serum",
            slug: "boj-glow-serum",
            type: "Niacinamide serum",
            note: "A gentle, daily-friendly option for tone + texture.",
          },
        ],
      },
      {
        step: "Moisturizer",
        why: "A consistent moisturizer helps you stay the course. Comfort improves adherence.",
        products: [
          {
            name: "Anua Heartleaf 70 Cream",
            slug: "anua-heartleaf-cream",
            type: "Light cream",
            note: "Good for combination skin.",
          },
          {
            name: "Curel Intensive Moisture Cream",
            slug: "curel-intensive-cream",
            type: "Ceramide-focused cream",
            note: "Adds resilience when skin is reactive.",
          },
        ],
      },
      {
        step: "SPF",
        why: "SPF is the tone step you can\u2019t skip. It prevents darkening and supports long-term clarity.",
        products: [
          {
            name: "Rohto Skin Aqua UV",
            slug: "rohto-skin-aqua-uv",
            type: "Lightweight SPF",
            note: "Easy reapplication encourages consistency.",
          },
          {
            name: "Beauty of Joseon Relief Sun",
            slug: "boj-relief-sun",
            type: "Daily SPF",
            note: "Comfortable daily wear.",
          },
        ],
      },
    ],
  },
];

function findRoutine(slug: string | undefined) {
  return routines.find((r) => r.slug === slug) ?? null;
}

export default function RoutinePage() {
  const [, params] = useRoute("/routines/:slug");
  const routine = findRoutine(params?.slug);

  if (!routine) {
    return (
      <div className="ds-container py-16" data-testid="status-routine-not-found">
        <div className="font-serif text-2xl">Routine not found</div>
        <p className="mt-2 text-sm text-muted-foreground">
          The routine you\u2019re looking for isn\u2019t in this prototype.
        </p>
        <div className="mt-6">
          <Button data-testid="button-back-routines" asChild>
            <Link href="/routines">
              <a className="inline-flex items-center gap-2">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Back to routines
              </a>
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="ds-container py-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs text-muted-foreground" data-testid="text-routine-breadcrumb">
                Dear Skin / Routines
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-routine-title">
                {routine.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground" data-testid="text-routine-overview">
                {routine.overview}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {["Cleanser", "Treatment", "Moisturizer", "SPF"].map((t, i) => (
                  <Badge key={t} variant="secondary" className="border border-border/60 bg-background" data-testid={`badge-routine-step-${i}`}>
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            <Button variant="secondary" className="hidden sm:inline-flex" data-testid="button-back-to-routines" asChild>
              <Link href="/routines">
                <a className="inline-flex items-center gap-2">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="ds-container py-12">
        <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-routine-who">
          <div className="text-xs text-muted-foreground">Who this routine is for</div>
          <div className="mt-2 text-sm leading-relaxed" data-testid="text-routine-who">
            {routine.who}
          </div>
        </Card>

        <div className="mt-10">
          <h2 className="font-serif text-2xl tracking-tight" data-testid="text-routine-steps-title">
            Step-by-step
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground" data-testid="text-routine-steps-subtitle">
            Cleanser \u2192 Treatment \u2192 Moisturizer \u2192 SPF. The sequence stays consistent; product choice adapts.
          </p>

          <div className="mt-6 ds-grid lg:grid-cols-2">
            {routine.steps.map((s, idx) => (
              <Card key={s.step} className="rounded-2xl border bg-background p-6 shadow-sm" data-testid={`card-routine-step-${idx}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-muted-foreground">Step {idx + 1}</div>
                    <div className="mt-1 font-serif text-xl tracking-tight" data-testid={`text-routine-step-title-${idx}`}>
                      {s.step}
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-sm text-muted-foreground" data-testid={`text-routine-step-why-${idx}`}>
                  {s.why}
                </div>

                <div className="mt-5 grid gap-3">
                  {s.products.map((p, pIdx) => (
                    <div key={p.slug} className="rounded-xl border bg-background/60 p-4" data-testid={`card-routine-product-${p.slug}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-sm font-medium" data-testid={`text-routine-product-name-${p.slug}`}>
                            {p.name}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground" data-testid={`text-routine-product-type-${p.slug}`}>
                            {p.type}
                          </div>
                        </div>
                        <Button variant="secondary" size="sm" className="border border-border/60 bg-background" data-testid={`button-open-product-${p.slug}`} asChild>
                          <Link href={`/products/${p.slug}`}>
                            <a className="inline-flex items-center gap-2">
                              View
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </Link>
                        </Button>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground" data-testid={`text-routine-product-note-${p.slug}`}>
                        {p.note}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
