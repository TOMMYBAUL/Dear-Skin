import { Link, useRoute } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Product = {
  name: string;
  slug: string;
  intro: string;
  why: string;
  ingredients: Array<{ name: string; simple: string }>;
  skin: string[];
  concerns: string[];
  howToUse: string[];
  routineFit: string;
  category: string;
};

const products: Product[] = [
  {
    name: "Dear Skin Starter Set",
    slug: "dear-skin-starter-set",
    category: "Routine system",
    intro:
      "A simple, barrier-first set designed to help you start a consistent routine without guesswork.",
    why: "Most skincare fails at the consistency layer. This set exists to reduce friction: four steps, clear use, and products that play well together.",
    ingredients: [
      { name: "Glycerin", simple: "Helps hold water in the skin for day-to-day comfort." },
      { name: "Ceramides", simple: "Support the barrier so skin tolerates routine steps better." },
      { name: "UV filters", simple: "Protect skin from daily UV exposure that compounds irritation and marks." },
    ],
    skin: ["Normal", "Combination", "Dry", "Sensitive"],
    concerns: ["Barrier repair", "Texture", "Dehydration"],
    howToUse: [
      "Cleanse gently (PM; optional AM based on skin type).",
      "Apply a hydration/treatment layer on damp skin.",
      "Seal with moisturizer.",
      "Finish with SPF in the morning; reapply as needed.",
    ],
    routineFit: "This is a complete baseline routine: Cleanser → Treatment → Moisturizer → SPF.",
  },
  {
    name: "Beauty of Joseon Relief Sun",
    slug: "boj-relief-sun",
    category: "Sunscreen",
    intro: "A daily sunscreen with a comfortable finish—designed to be worn consistently.",
    why: "SPF is the step that protects every other step. This product exists to make daily wear feel effortless, so protection becomes routine.",
    ingredients: [
      { name: "UV filters", simple: "Provide broad-spectrum protection against daily exposure." },
      { name: "Humectants", simple: "Support comfort so the formula doesn’t feel drying." },
      { name: "Soothing base", simple: "Helps reduce that “tight” sunscreen feeling." },
    ],
    skin: ["Normal", "Combination", "Sensitive"],
    concerns: ["Hyperpigmentation", "Barrier support"],
    howToUse: [
      "Apply as the final step of your morning routine.",
      "Use a generous amount for meaningful protection.",
      "Reapply every 2–3 hours when outdoors or after sweating.",
    ],
    routineFit: "Final AM step. Works best when paired with a comfortable moisturizer underneath.",
  },
  {
    name: "Hada Labo Gokujyun Lotion",
    slug: "hada-labo-gokujyun-lotion",
    category: "Hydration layer",
    intro: "A layerable hydration step to reduce tightness and support a calm routine.",
    why: "Hydration improves tolerance. This product exists to make the routine feel comfortable enough to repeat daily.",
    ingredients: [
      { name: "Hyaluronic acid", simple: "Binds water to support a plumper, more comfortable feel." },
      { name: "Glycerin", simple: "A reliable humectant for daily hydration." },
      { name: "Simple base", simple: "Designed to layer without pilling or heaviness." },
    ],
    skin: ["Normal", "Dry", "Dehydrated", "Sensitive"],
    concerns: ["Barrier repair", "Dehydration"],
    howToUse: [
      "Apply after cleansing on damp skin.",
      "Layer once or twice depending on tightness.",
      "Follow with moisturizer to reduce water loss.",
    ],
    routineFit: "Fits in the Treatment step as a hydration-first layer.",
  },
  {
    name: "SKIN1004 Centella Ampoule",
    slug: "skin1004-centella-ampoule",
    category: "Soothing serum",
    intro: "A minimal, calming ampoule designed to reduce reactivity and support barrier recovery.",
    why: "When skin is reactive, fewer variables help. This exists as a simple, single-focus layer that’s easy to integrate.",
    ingredients: [
      { name: "Centella asiatica", simple: "A soothing botanical often used to calm irritation." },
      { name: "Humectants", simple: "Support hydration for a comfortable finish." },
      { name: "Minimal formula", simple: "Less to react to; easier for sensitive skin." },
    ],
    skin: ["Sensitive", "Dehydrated", "Combination"],
    concerns: ["Sensitivity", "Barrier repair"],
    howToUse: [
      "Apply after cleansing (and after hydrating toner if used).",
      "Use 1–2 pumps and pat gently.",
      "Follow with moisturizer.",
    ],
    routineFit: "Fits in Treatment. Especially useful when you’re pausing strong actives.",
  },
  {
    name: "Curel Intensive Moisture Cream",
    slug: "curel-intensive-cream",
    category: "Moisturizer",
    intro: "A ceramide-focused moisturizer designed to reduce dryness and support barrier function.",
    why: "This exists to reduce water loss and improve tolerance to routine steps—especially in dry weather or reactive periods.",
    ingredients: [
      { name: "Ceramides", simple: "Support the barrier and reduce moisture loss." },
      { name: "Emollients", simple: "Smooth roughness and reduce tightness." },
      { name: "Gentle base", simple: "Designed for sensitive skin and daily use." },
    ],
    skin: ["Dry", "Sensitive", "Normal"],
    concerns: ["Barrier repair", "Dryness"],
    howToUse: [
      "Apply after hydration/treatment.",
      "Use a thin layer; add more on dry areas.",
      "In the morning, follow with SPF.",
    ],
    routineFit: "Moisturizer step. Acts as a buffer when using more active treatments.",
  },
  {
    name: "Rohto Melano CC Essence",
    slug: "rohto-melano-cc-essence",
    category: "Treatment",
    intro: "A focused brightening essence designed to support clarity and reduce the look of post-blemish marks over time.",
    why: "This exists as a single-focus step: tone support with a steady cadence. The goal is gradual improvement without overwhelming the barrier.",
    ingredients: [
      { name: "Vitamin C derivative", simple: "Supports brightness and helps even the look of tone." },
      { name: "Simple base", simple: "Designed for targeted application." },
      { name: "Hydration support", simple: "Helps reduce dryness around treatment zones." },
    ],
    skin: ["Normal", "Combination", "Oily"],
    concerns: ["Hyperpigmentation", "Post-blemish marks"],
    howToUse: [
      "Apply after cleansing and hydration layers.",
      "Start 2–3x/week, then increase if tolerated.",
      "Use SPF daily to protect tone progress.",
    ],
    routineFit: "Treatment step. Pair with a supportive moisturizer if skin runs dry.",
  },
  {
    name: "Round Lab 1025 Dokdo Cleanser",
    slug: "round-lab-dokdo-cleanser",
    category: "Cleanser",
    intro: "A gentle daily cleanser that removes buildup without leaving skin feeling stripped.",
    why: "Cleansing sets the tone for the whole routine. This exists as a low-friction baseline that doesn’t create tightness that can lead to over-correction.",
    ingredients: [
      { name: "Mild surfactants", simple: "Clean effectively while reducing irritation risk." },
      { name: "Humectants", simple: "Support comfort after rinsing." },
      { name: "Balanced formula", simple: "Designed for repeat daily use." },
    ],
    skin: ["Normal", "Combination", "Sensitive"],
    concerns: ["Breakouts", "Dehydration"],
    howToUse: [
      "Massage onto wet skin for 30–60 seconds.",
      "Rinse thoroughly with lukewarm water.",
      "Follow immediately with hydration.",
    ],
    routineFit: "First step AM/PM. In the morning, optional based on dryness.",
  },
  {
    name: "Anua Heartleaf 70 Cream",
    slug: "anua-heartleaf-cream",
    category: "Moisturizer",
    intro: "A lightweight cream designed to calm and hydrate without heaviness.",
    why: "Some skin needs moisture without occlusion. This exists as a comfortable daily layer for combination or congestion-prone skin.",
    ingredients: [
      { name: "Heartleaf", simple: "A calming ingredient often used for reactive skin." },
      { name: "Humectants", simple: "Support hydration with a light finish." },
      { name: "Soft emollients", simple: "Reduce roughness without feeling heavy." },
    ],
    skin: ["Combination", "Normal", "Sensitive"],
    concerns: ["Sensitivity", "Texture"],
    howToUse: [
      "Apply after treatment layers.",
      "Use a thin layer; add more if skin feels tight.",
      "Finish with SPF in the morning.",
    ],
    routineFit: "Moisturizer step. Pairs well with hydrating toners and light serums.",
  },
];

function findProduct(slug: string | undefined) {
  return products.find((p) => p.slug === slug) ?? null;
}

export default function ProductPage() {
  const [, params] = useRoute("/products/:slug");
  const product = findProduct(params?.slug);

  if (!product) {
    return (
      <div className="ds-container py-16" data-testid="status-product-not-found">
        <div className="font-serif text-2xl">Product not found</div>
        <p className="mt-2 text-sm text-muted-foreground">The product you’re looking for isn’t in this prototype.</p>
        <div className="mt-6">
          <Button data-testid="button-back-home" asChild>
            <Link href="/">
              <a className="inline-flex items-center gap-2" data-testid="link-back-home">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Back to homepage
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
              <div className="text-xs text-muted-foreground" data-testid="text-product-breadcrumb">
                Dear Skin / Product
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-product-name">
                {product.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground" data-testid="text-product-intro">
                {product.intro}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge
                  variant="secondary"
                  className="border border-border/60 bg-background"
                  data-testid="badge-product-category"
                >
                  {product.category}
                </Badge>
                {product.concerns.slice(0, 2).map((c, i) => (
                  <Badge
                    key={c}
                    variant="secondary"
                    className="border border-border/60 bg-background"
                    data-testid={`badge-product-concern-${i}`}
                  >
                    {c}
                  </Badge>
                ))}
              </div>
            </div>

            <Button variant="secondary" className="hidden sm:inline-flex" data-testid="button-product-back" asChild>
              <Link href="/">
                <a className="inline-flex items-center gap-2" data-testid="link-product-back">
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="ds-container py-12">
        <div className="ds-grid lg:grid-cols-12">
          <Card
            className="rounded-2xl border bg-background p-6 shadow-sm lg:col-span-7"
            data-testid="card-product-main"
          >
            <section>
              <h2 className="font-serif text-2xl tracking-tight" data-testid="text-product-why-title">
                Why this product exists
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-product-why">
                {product.why}
              </p>
            </section>

            <div className="my-8 h-px ds-hairline" role="separator" />

            <section>
              <h2 className="font-serif text-2xl tracking-tight" data-testid="text-product-ingredients-title">
                Key ingredients (simply explained)
              </h2>
              <div className="mt-4 grid gap-3">
                {product.ingredients.map((ing, idx) => (
                  <div key={ing.name} className="rounded-xl border bg-background/60 p-4" data-testid={`card-ingredient-${idx}`}>
                    <div className="text-sm font-medium" data-testid={`text-ingredient-name-${idx}`}>
                      {ing.name}
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-ingredient-simple-${idx}`}>
                      {ing.simple}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="my-8 h-px ds-hairline" role="separator" />

            <section>
              <h2 className="font-serif text-2xl tracking-tight" data-testid="text-product-how-title">
                How to use
              </h2>
              <ol className="mt-4 space-y-2 text-sm text-muted-foreground">
                {product.howToUse.map((t, i) => (
                  <li key={t} className="flex gap-3" data-testid={`row-howto-${i}`}>
                    <div
                      className="mt-0.5 h-5 w-5 flex-none rounded-full border bg-background text-center text-xs leading-5 text-muted-foreground"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </div>
                    <div>{t}</div>
                  </li>
                ))}
              </ol>
            </section>

            <div className="my-8 h-px ds-hairline" role="separator" />

            <section>
              <h2 className="font-serif text-2xl tracking-tight" data-testid="text-product-fit-title">
                Where it fits in a routine
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-product-fit">
                {product.routineFit}
              </p>
            </section>
          </Card>

          <div className="lg:col-span-5">
            <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-product-sidebar">
              <div className="text-xs text-muted-foreground" data-testid="text-product-sidebar-label">
                Quick fit
              </div>

              <div className="mt-3">
                <div className="text-sm font-medium">Skin types</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.skin.map((t, i) => (
                    <Badge key={t} variant="secondary" className="border border-border/60 bg-background" data-testid={`badge-skin-${i}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-sm font-medium">Skin concerns</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.concerns.map((t, i) => (
                    <Badge key={t} variant="secondary" className="border border-border/60 bg-background" data-testid={`badge-concern-${i}`}>
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border bg-background/60 p-4">
                <div className="text-sm font-medium" data-testid="text-product-sidebar-note-title">
                  Note
                </div>
                <p className="mt-2 text-sm text-muted-foreground" data-testid="text-product-sidebar-note">
                  Product copy in this prototype is intentionally calm and educational. No exaggerated claims; just routine context.
                </p>
              </div>

              <div className="mt-6 grid gap-3">
                <Button data-testid="button-view-routines" asChild>
                  <Link href="/routines">
                    <a data-testid="link-view-routines">Browse routines</a>
                  </Link>
                </Button>
                <Button variant="secondary" data-testid="button-view-education" asChild>
                  <Link href="/education">
                    <a data-testid="link-view-education">Read education</a>
                  </Link>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
