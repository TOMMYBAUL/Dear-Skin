import { Link, useRoute } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Guide = {
  title: string;
  slug: string;
  sections: Array<{ heading: string; body: string }>;
};

const guides: Guide[] = [
  {
    title: "Ingredient guide: Centella Asiatica",
    slug: "centella-guide",
    sections: [
      {
        heading: "What it is",
        body: "Centella asiatica is a botanical ingredient used widely in Korean and Japanese skincare for its soothing profile. It\u2019s often found in serums, toners, and creams designed for sensitive or reactive skin.",
      },
      {
        heading: "What it does (simply)",
        body: "Centella is commonly used to help calm the look of redness and reduce the feeling of irritation. It\u2019s not a dramatic \u201covernight\u201d ingredient; it\u2019s a consistency ingredient.",
      },
      {
        heading: "Where it fits",
        body: "Centella fits best in the Treatment step as a soothing layer\u2014especially when you\u2019re reducing stronger actives or recovering from overuse.",
      },
      {
        heading: "How to choose well",
        body: "Prefer formulas with a short ingredient list, minimal fragrance, and clear texture expectations. If your skin is reactive, introduce one new product at a time and keep the rest of the routine stable.",
      },
    ],
  },
  {
    title: "Asian vs Western skincare: a practical difference",
    slug: "asian-vs-western",
    sections: [
      {
        heading: "Different formulation goals",
        body: "Many Asian skincare products are engineered for daily repeat use: comfortable textures, barrier-minded formulation, and practical layering. The goal is often adherence, not intensity.",
      },
      {
        heading: "Barrier-first changes the timeline",
        body: "When the barrier is stable, skin tolerates actives better and inflammation stays quieter. Improvements often look slower at first, but the routine is easier to keep\u2014and that tends to win.",
      },
      {
        heading: "Sunscreen culture and wearability",
        body: "Korean and Japanese sunscreens are often designed with cosmetic elegance in mind. When SPF is comfortable, it becomes a habit\u2014and that habit amplifies results from every other step.",
      },
      {
        heading: "Layering as a design choice",
        body: "Instead of one heavy product, routines may use multiple light layers. This can help tune hydration and comfort without feeling occlusive. It\u2019s optional\u2014not a requirement.",
      },
    ],
  },
  {
    title: "Common skincare mistakes (and quiet fixes)",
    slug: "common-mistakes",
    sections: [
      {
        heading: "Over-cleansing",
        body: "If skin feels tight after cleansing, the cleanser is likely too aggressive or you\u2019re cleansing too often. A gentle cleanser and fewer morning cleanses can reduce irritation quickly.",
      },
      {
        heading: "Too many actives at once",
        body: "Stacking exfoliants, retinoids, and vitamin C can look productive but often leads to sensitization. A better approach is one primary active, a supportive base, and a predictable cadence.",
      },
      {
        heading: "Inconsistent SPF",
        body: "SPF is the step that protects your progress. If it\u2019s inconsistent, marks linger longer and irritation compounds. Choose a sunscreen you\u2019ll actually wear.",
      },
      {
        heading: "Changing products too quickly",
        body: "Frequent switching makes it hard to know what\u2019s working. Keep a routine stable for at least a few weeks before making changes\u2014and change one variable at a time.",
      },
    ],
  },
];

function findGuide(slug: string | undefined) {
  return guides.find((g) => g.slug === slug) ?? null;
}

export default function GuidePage() {
  const [, params] = useRoute("/education/:slug");
  const guide = findGuide(params?.slug);

  if (!guide) {
    return (
      <div className="ds-container py-16" data-testid="status-guide-not-found">
        <div className="font-serif text-2xl">Guide not found</div>
        <p className="mt-2 text-sm text-muted-foreground">
          The guide you\u2019re looking for isn\u2019t in this prototype.
        </p>
        <div className="mt-6">
          <Button data-testid="button-back-education" asChild>
            <Link href="/education">
              <a className="inline-flex items-center gap-2">
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Back to education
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
              <div className="text-xs text-muted-foreground" data-testid="text-guide-breadcrumb">
                Dear Skin / Education
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-guide-heading">
                {guide.title}
              </h1>
            </div>
            <Button variant="secondary" className="hidden sm:inline-flex" data-testid="button-guide-back" asChild>
              <Link href="/education">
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
        <div className="grid gap-6">
          {guide.sections.map((s, idx) => (
            <Card key={s.heading} className="rounded-2xl border bg-background p-6 shadow-sm" data-testid={`card-guide-section-${idx}`}>
              <h2 className="font-serif text-2xl tracking-tight" data-testid={`text-guide-section-heading-${idx}`}>
                {s.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid={`text-guide-section-body-${idx}`}>
                {s.body}
              </p>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
