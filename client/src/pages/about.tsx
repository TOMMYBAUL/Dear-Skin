import { Link } from "wouter";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="ds-container py-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs text-muted-foreground" data-testid="text-about-breadcrumb">
                Dear Skin / About
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-about-heading">
                Why Dear Skin
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground" data-testid="text-about-intro">
                Dear Skin is an expert-curated boutique. We keep the edit intentionally small, describe products without hype, and build routines that prioritize compatibility.
              </p>
            </div>
            <Button variant="secondary" className="hidden sm:inline-flex" data-testid="button-about-back" asChild>
              <Link href="/">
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
        <div className="ds-grid lg:grid-cols-3">
          <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-about-philosophy">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-about-philosophy-title">
              Our curation philosophy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-philosophy-body">
              We curate like editors. The goal is not maximum choice; it\u2019s fewer, better options that work together. We prioritize formulation quality, barrier respect, and routine fit\u2014then explain the reasoning in plain language.
            </p>
          </Card>

          <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-about-brands">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-about-brands-title">
              Why these brands
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-brands-body">
              We choose brands with consistent formulation discipline and products that layer well. We avoid noisy assortments and focus on a small set of dependable categories: cleansers, hydration layers, treatments, moisturizers, and sunscreens.
            </p>
          </Card>

          <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-about-expertise">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-about-expertise-title">
              The expertise behind selection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-expertise-body">
              Selection is based on ingredient literacy, tolerance-first routine building, and a practical understanding of how real people use skincare. We test for texture, compatibility, and clarity of use\u2014not marketing narratives.
            </p>
          </Card>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-about-standards">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-about-standards-title">
              Standards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-standards-body">
              Original products, direct sourcing when possible, and clear guidance. If we can\u2019t explain where something fits, it doesn\u2019t belong in the edit.
            </p>
          </Card>

          <Card className="rounded-2xl border bg-background p-6 shadow-sm" data-testid="card-about-tone">
            <h2 className="font-serif text-2xl tracking-tight" data-testid="text-about-tone-title">
              Tone\n            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-about-tone-body">
              Calm, confident, expert. No discount language, no pressure, no exaggerated claims. The site is designed to help you choose well\u2014then get out of your way.
            </p>
          </Card>
        </div>
      </main>
    </div>
  );
}
