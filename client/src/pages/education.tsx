import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const guides = [
  {
    title: "Ingredient guide: Centella Asiatica",
    slug: "centella-guide",
    summary:
      "What it is, what it does, and how to use it without overcomplicating your routine.",
    tag: "Ingredient guide",
  },
  {
    title: "Asian vs Western skincare: a practical difference",
    slug: "asian-vs-western",
    summary:
      "Formulation philosophy, texture engineering, layering, and why barrier focus changes outcomes over time.",
    tag: "Framework",
  },
  {
    title: "Common skincare mistakes (and quiet fixes)",
    slug: "common-mistakes",
    summary:
      "Over-cleansing, too many actives, inconsistent SPF. Small changes that support consistency.",
    tag: "Checklist",
  },
];

export default function EducationIndex() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="ds-container py-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs text-muted-foreground" data-testid="text-education-kicker">
                Dear Skin / Education
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-education-heading">
                Education
              </h1>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground"
                data-testid="text-education-intro"
              >
                Guides designed to reduce decision fatigue. Clear definitions, routine context, and practical guardrails.
              </p>
            </div>
            <Button
              variant="secondary"
              className="hidden sm:inline-flex"
              data-testid="button-education-home"
              asChild
            >
              <Link href="/">
                <a className="inline-flex items-center gap-2" data-testid="link-education-home">
                  Back to homepage
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="ds-container py-12">
        <div className="ds-grid lg:grid-cols-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/education/${g.slug}`}>
              <a
                className="group rounded-2xl border bg-background p-6 shadow-sm transition-all hover:shadow-md"
                data-testid={`card-guide-${g.slug}`}
              >
                <div className="text-xs text-muted-foreground" data-testid={`text-guide-tag-${g.slug}`}>
                  {g.tag}
                </div>
                <div className="mt-2 font-serif text-xl tracking-tight" data-testid={`text-guide-title-${g.slug}`}>
                  {g.title}
                </div>
                <p className="mt-3 text-sm text-muted-foreground" data-testid={`text-guide-summary-${g.slug}`}>
                  {g.summary}
                </p>
                <div
                  className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                  data-testid={`link-guide-open-${g.slug}`}
                >
                  Read
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </a>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
