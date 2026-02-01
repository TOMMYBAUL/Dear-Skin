import { Link } from "wouter";
import {
  ArrowRight,
  ChevronRight,
  Heart,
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

const concerns: SkinConcern[] = [
  {
    title: "Acne & breakouts",
    slug: "acne-breakouts",
    description: "Calm congestion without stripping the barrier. Gentle cleansing + targeted treatment.",
    icon: <Heart className="h-4 w-4 text-brand-pink" />,
  },
  {
    title: "Sensitive skin",
    slug: "sensitive-skin",
    description: "Lower irritation risk. Barrier-first actives and fragrance-free options.",
    icon: <Heart className="h-4 w-4 text-brand-pink" />,
  },
  {
    title: "Barrier repair",
    slug: "barrier-repair",
    description: "Rebuild resilience with ceramides, fatty acids, and humectants.",
    icon: <Heart className="h-4 w-4 text-brand-pink" />,
  },
  {
    title: "Hyperpigmentation",
    slug: "hyperpigmentation",
    description: "Brighten tone thoughtfully. Melanin-safe actives and consistent SPF.",
    icon: <Heart className="h-4 w-4 text-brand-pink" />,
  },
  {
    title: "Glow & texture",
    slug: "glow-texture",
    description: "Restore clarity with controlled exfoliation and steady hydration.",
    icon: <Heart className="h-4 w-4 fill-brand-pink text-brand-pink" />,
  },
];

const brands = [
  {
    name: "Hada Labo",
    region: "Japan",
    note: "Hydration fundamentals. Formulas built around humectant layering.",
    why: "The standard for humectant layering."
  },
  {
    name: "Anua",
    region: "Korea",
    note: "Minimal, soothing routines. Calming essentials with high heartleaf purity.",
    why: "Exceptional botanical sourcing."
  },
  {
    name: "Beauty of Joseon",
    region: "Korea",
    note: "Modern hanbang care with elegant textures and barrier-friendly actives.",
    why: "Perfect balance of tradition and tech."
  },
  {
    name: "SKIN1004",
    region: "Korea",
    note: "Sensitive-skin favorites using high-purity centella asiatica.",
    why: "Gold standard for pure centella."
  },
];

const routines = [
  {
    title: "Calm & Clear",
    slug: "calm-clear",
    for: "Breakout-prone skin needing clarity without dehydration.",
    steps: ["Cleanser", "Treatment", "Moisturizer", "SPF"],
  },
  {
    title: "Barrier Reset",
    slug: "barrier-reset",
    for: "Sensitivity from stress or over-exfoliation. Restore comfort.",
    steps: ["Cleanser", "Treatment", "Moisturizer", "SPF"],
  },
];

function HeartIcon() {
  return <Heart className="h-3 w-3 fill-brand-pink text-brand-pink inline-block mb-1" />;
}

function SectionHeading({ title, subtitle, centered = false }: { title: string; subtitle?: string; centered?: boolean }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-foreground mb-4" data-testid="text-section-title">
        {title}
      </h2>
      {subtitle && <p className="text-muted-foreground max-w-2xl mx-auto lg:mx-0">{subtitle}</p>}
    </div>
  );
}

function TopNav() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-brand-pink/10">
      <div className="ds-container">
        <div className="flex h-16 items-center justify-between">
          <Link href="/">
            <a className="flex flex-col items-start group" data-testid="link-home">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-xl font-black tracking-tight uppercase" data-testid="text-brand">Dear Skin</span>
                <Heart className="h-3.5 w-3.5 fill-brand-pink text-brand-pink" />
              </div>
            </a>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {["Routines", "Education", "About"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}>
                <a className="text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground hover:text-brand-pink transition-colors">
                  {item}
                </a>
              </Link>
            ))}
          </nav>

          <Button data-testid="button-shop" size="sm" className="bg-foreground text-background hover:bg-brand-pink transition-colors px-6" asChild>
            <Link href="/products/dear-skin-starter-set">
              <a className="text-[10px] uppercase tracking-[0.15em] font-bold">Shop The Edit</a>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <div className="min-h-dvh bg-background">
      <TopNav />

      <main>
        {/* HERO SECTION - REDUCED HEIGHT */}
        <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-brand-pink/10">
           <div className="ds-container">
              <div className="max-w-2xl">
                 <h1 className="font-serif text-4xl md:text-6xl leading-tight tracking-tighter text-foreground mb-6">
                    Asian skincare, <br />
                    <span className="text-brand-pink italic">curated with intention.</span>
                 </h1>
                 <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    A selective edit of formulas chosen for performance, formulation, and skin compatibility. Selected like an editor, not an algorithm.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <Button size="lg" className="bg-foreground text-background px-8 rounded-none text-[10px] uppercase tracking-[0.2em] font-bold">
                       Shop The Collection
                    </Button>
                    <Button size="lg" variant="ghost" className="px-8 rounded-none text-[10px] uppercase tracking-[0.2em] font-bold border border-foreground/10" asChild>
                       <Link href="/about">
                          <a>Our Philosophy</a>
                       </Link>
                    </Button>
                 </div>
              </div>
           </div>
        </section>

        {/* SYSTEMS SECTION - MOVED HIGHER & REFINED */}
        <section className="py-20 bg-foreground text-background">
          <div className="ds-container text-center max-w-3xl">
             <h2 className="font-serif text-3xl md:text-5xl tracking-tight mb-6">Systems, not hauls.</h2>
             <p className="text-lg text-background/60 leading-relaxed mb-12">
                Clarity comes from consistency. Each routine is a clean sequence with a specific purpose behind every step. Adherence is the only variable that matters.
             </p>
             
             <div className="grid md:grid-cols-2 gap-8 text-left">
                {routines.map((r, i) => (
                   <div key={i} className="border border-background/10 p-8 hover:border-brand-pink transition-colors">
                      <div className="flex justify-between items-start mb-6">
                         <h3 className="font-serif text-2xl">{r.title}</h3>
                         <ArrowRight className="h-5 w-5 text-brand-pink" />
                      </div>
                      <p className="text-sm text-background/50 mb-8">{r.for}</p>
                      <div className="flex flex-wrap gap-4">
                         {r.steps.map((step, idx) => (
                            <span key={idx} className="text-[9px] uppercase tracking-widest font-bold text-background/80 flex items-center gap-1">
                               <span className="text-brand-pink">0{idx+1}</span> {step}
                            </span>
                         ))}
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </section>

        {/* STATEMENT 1 */}
        <section className="py-20 text-center bg-white border-b border-brand-pink/10">
           <div className="ds-container">
              <h3 className="font-serif text-3xl md:text-4xl italic tracking-tight text-foreground/80">
                 “Fewer products. Better skin.”
              </h3>
           </div>
        </section>

        {/* WHY ASIAN SKINCARE - DECLARATIVE VOICE */}
        <section className="py-24 bg-brand-pink-soft/20">
          <div className="ds-container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <SectionHeading 
                  title="The Case for Barrier Respect" 
                  subtitle="Asian skincare excels where others overwhelm. It is a philosophy of formulation discipline, humectant layering, and innovation that respects the skin’s biological boundary."
               />
               <div className="space-y-8">
                  {[
                     { title: "Formulation Discipline", desc: "Balanced actives that perform without aggression." },
                     { title: "Barrier Focus", desc: "Hydration and lipids first. A strong barrier is a resilient one." },
                     { title: "Practical Innovation", desc: "Sunscreens and delivery systems designed for real life." }
                  ].map((item, i) => (
                     <div key={i} className="flex gap-4">
                        <HeartIcon />
                        <div>
                           <h4 className="font-bold text-xs uppercase tracking-widest mb-1">{item.title}</h4>
                           <p className="text-muted-foreground text-sm">{item.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          </div>
        </section>

        {/* SHOP BY CONCERN - GUIDING ROLE */}
        <section className="py-24 bg-white">
          <div className="ds-container">
            <SectionHeading 
               title="Select by Intention" 
               subtitle="Intentional curation to reduce decision fatigue. Each edit prioritizes routine compatibility."
            />
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
               {concerns.map((c) => (
                  <Link key={c.slug} href={`/products/${c.slug}`}>
                     <a className="group">
                        <div className="h-px w-full bg-brand-pink/20 mb-6" />
                        <h4 className="font-serif text-xl mb-3 group-hover:text-brand-pink transition-colors">{c.title}</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed mb-6">{c.description}</p>
                        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold group-hover:text-brand-pink transition-colors">
                           Explore <ArrowRight className="h-3 w-3" />
                        </div>
                     </a>
                  </Link>
               ))}
            </div>
          </div>
        </section>

        {/* CURATED BRANDS - PROOF ROLE */}
        <section className="py-24 bg-brand-pink-soft/10 border-t border-brand-pink/10">
          <div className="ds-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
               <SectionHeading 
                  title="The Curated Edit" 
                  subtitle="Only brands that pass the Dear Skin formulation audit. Selection is based on performance, not hype."
               />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
               {brands.map((b, i) => (
                  <div key={i} className="group">
                     <div className="flex justify-between items-baseline mb-4">
                        <h4 className="font-serif text-2xl">{b.name}</h4>
                        <span className="text-[10px] uppercase tracking-widest text-brand-pink font-bold">{b.region}</span>
                     </div>
                     <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{b.note}</p>
                     <div className="ds-editor-note">
                        <span className="text-[9px] uppercase tracking-widest font-bold text-foreground mb-1 block">Editor's Logic</span>
                        <p className="text-xs italic">{b.why}</p>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </section>

        {/* STATEMENT 2 */}
        <section className="py-24 text-center bg-white border-t border-brand-pink/10">
           <div className="ds-container">
              <h3 className="font-serif text-3xl md:text-4xl italic tracking-tight text-foreground/80">
                 “Compatibility over intensity.”
              </h3>
              <Button size="lg" className="mt-12 bg-foreground text-background px-10 rounded-none text-[10px] uppercase tracking-[0.2em] font-bold">
                 Browse All Routines
              </Button>
           </div>
        </section>
      </main>

      <footer className="bg-white pt-20 pb-12 border-t border-brand-pink/20">
         <div className="ds-container">
            <div className="grid lg:grid-cols-4 gap-12 mb-16">
               <div className="lg:col-span-1">
                  <Link href="/">
                     <a className="flex items-center gap-1.5 mb-6">
                        <span className="font-sans text-xl font-black tracking-tight uppercase">Dear Skin</span>
                        <Heart className="h-3 w-3 fill-brand-pink text-brand-pink" />
                     </a>
                  </Link>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                     An editorial edit of Korean and Japanese skincare. Curated with intention and clinical honesty.
                  </p>
               </div>
               <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Curation</h5>
                     <ul className="space-y-4 text-xs text-muted-foreground uppercase tracking-widest font-bold">
                        <li><Link href="/routines"><a className="hover:text-brand-pink transition-colors">Routines</a></Link></li>
                        <li><Link href="/education"><a className="hover:text-brand-pink transition-colors">Education</a></Link></li>
                        <li><Link href="/about"><a className="hover:text-brand-pink transition-colors">The Audit</a></Link></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Support</h5>
                     <ul className="space-y-4 text-xs text-muted-foreground uppercase tracking-widest font-bold">
                        <li><a href="#" className="hover:text-brand-pink transition-colors">Concierge</a></li>
                        <li><a href="#" className="hover:text-brand-pink transition-colors">Shipping</a></li>
                        <li><a href="#" className="hover:text-brand-pink transition-colors">Returns</a></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Connect</h5>
                     <ul className="space-y-4 text-xs text-muted-foreground uppercase tracking-widest font-bold">
                        <li><a href="#" className="hover:text-brand-pink transition-colors">Instagram</a></li>
                        <li><a href="#" className="hover:text-brand-pink transition-colors">Newsletter</a></li>
                     </ul>
                  </div>
               </div>
            </div>
            <div className="pt-8 border-t border-brand-pink/10 flex flex-col md:flex-row justify-between items-center gap-4">
               <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">© 2026 Dear Skin. Systems, not hauls.</p>
               <div className="flex gap-8">
                  <a href="#" className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground hover:text-brand-pink transition-colors">Privacy</a>
                  <a href="#" className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground hover:text-brand-pink transition-colors">Terms</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
