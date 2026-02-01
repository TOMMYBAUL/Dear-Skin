import { Link } from "wouter";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const routines = [
  {
    title: "Calm & Clear",
    slug: "calm-clear",
    summary:
      "For breakout-prone skin that needs clarity without dehydration. Calm inflammation, keep the barrier intact.",
    focus: ["Congestion", "Inflammation", "Barrier support"],
  },
  {
    title: "Barrier Reset",
    slug: "barrier-reset",
    summary:
      "For tightness, flaking, or sensitivity from stress or over-exfoliation. Restore comfort first.",
    focus: ["Ceramides", "Humectants", "Gentle cleansing"],
  },
  {
    title: "Even Tone",
    slug: "even-tone",
    summary:
      "For uneven tone and post-blemish marks. A steady approach: consistent SPF + targeted brightening.",
    focus: ["Tone", "Marks", "Consistency"],
  },
];

export default function RoutinesIndex() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b">
        <div className="ds-container py-10">
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="text-xs text-muted-foreground" data-testid="text-routines-kicker">
                Dear Skin / Routines
              </div>
              <h1 className="mt-2 font-serif text-4xl tracking-tight" data-testid="text-routines-heading">
                Routines
              </h1>
              <p
                className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground"
                data-testid="text-routines-intro"
              >
                A routine is a sequence with intent. We keep the steps consistent, then vary products based on tolerance,
                texture preference, and concern.
              </p>
            </div>
            <Button
              variant="secondary"
              className="hidden sm:inline-flex"
              data-testid="button-routines-home"
              asChild
            >
              <Link href="/">
                <a className="inline-flex items-center gap-2" data-testid="link-routines-home">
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
          {routines.map((r, i) => (
            <Card
              key={r.slug}
              className="rounded-2xl border bg-background p-6 shadow-sm"
              data-testid={`card-routine-index-${r.slug}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div
                    className="font-serif text-xl tracking-tight"
                    data-testid={`text-routine-index-title-${i}`}
                  >
                    {r.title}
                  </div>
                  <p
                    className="mt-2 text-sm text-muted-foreground"
                    data-testid={`text-routine-index-summary-${i}`}
                  >
                    {r.summary}
                  </p>
                </div>
                <div
                  className="rounded-xl border bg-background/70 px-3 py-2 text-xs text-muted-foreground"
                  data-testid={`badge-routine-index-${i}`}
                >
                  4 steps
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {r.focus.map((t, idx) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="border border-border/60 bg-background"
                    data-testid={`badge-routine-index-${r.slug}-${idx}`}
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-6">
                <Button className="w-full" data-testid={`button-open-routine-index-${r.slug}`} asChild>
                  <Link href={`/routines/${r.slug}`}>
                    <a className="inline-flex items-center justify-center gap-2" data-testid={`link-open-routine-${r.slug}`}>
                      View routine
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
