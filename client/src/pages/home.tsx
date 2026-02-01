import { Link } from "wouter";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Leaf,
  Shield,
  Sparkles,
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
    description: "Calm active congestion without stripping the barrier. Focus: gentle cleansing + targeted treatment.",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    title: "Sensitive skin",
    slug: "sensitive-skin",
    description: "Lower irritation risk with fewer variables, barrier-first actives, and fragrance-free options.",
    icon: <Leaf className="h-4 w-4" />,
  },
  {
    title: "Barrier repair",
    slug: "barrier-repair",
    description: "Rebuild comfort and resilience with ceramides, fatty acids, and humectants.",
    icon: <Shield className="h-4 w-4" />,
  },
  {
    title: "Hyperpigmentation",
    slug: "hyperpigmentation",
    description: "Brighten uneven tone thoughtfully. Focus: melanin-safe actives and consistent SPF.",
    icon: <Sparkles className="h-4 w-4" />,
  },
  {
    title: "Glow & texture",
    slug: "glow-texture",
    description: "Smooth surface texture and restore clarity with controlled exfoliation and hydration.",
    icon: <Heart className="h-4 w-4 fill-brand-pink text-brand-pink" />,
  },
];

const brands = [
  {
    name: "Hada Labo",
    region: "Japan",
    note: "Hydration fundamentals. Simple formulas built around humectants and skin comfort.",
    why: "Unrivaled humectant layering."
  },
  {
    name: "Anua",
    region: "Korea",
    note: "Minimal, soothing routines. Known for gentle toners and calming daily essentials.",
    why: "Exceptional heartleaf sourcing."
  },
  {
    name: "Beauty of Joseon",
    region: "Korea",
    note: "Modern hanbang-inspired care with elegant textures and barrier-friendly actives.",
    why: "Perfect balance of tradition and tech."
  },
  {
    name: "SKIN1004",
    region: "Korea",
    note: "Sensitive-skin favorites, centella-forward formulas, and clean, light textures.",
    why: "The gold standard for pure centella."
  },
];

const routines = [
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
];

function HeartIcon() {
  return <Heart className="h-3 w-3 fill-brand-pink text-brand-pink inline-block mb-1" />;
}

function SectionHeading({ title, subtitle, centered = false }: { title: string; subtitle?: string; centered?: boolean }) {
  return (
    <div className={centered ? "text-center" : ""}>
      <div className="flex items-center gap-2 mb-2 justify-center lg:justify-start">
         <div className="h-[1px] w-8 bg-brand-pink" />
         <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-semibold">The Edit</span>
      </div>
      <h2 className="font-serif text-3xl md:text-4xl tracking-tight text-foreground" data-testid="text-section-title">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-muted-foreground max-w-2xl mx-auto lg:mx-0">{subtitle}</p>}
    </div>
  );
}

function TopNav() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-brand-pink/10">
      <div className="ds-container">
        <div className="flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex flex-col items-start group" data-testid="link-home">
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-2xl font-black tracking-tight uppercase" data-testid="text-brand">Dear Skin</span>
                <Heart className="h-4 w-4 fill-brand-pink text-brand-pink -mt-1" />
              </div>
              <div className="h-1 w-full bg-brand-pink mt-[-2px] scale-x-100 origin-left transition-transform" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-muted-foreground mt-1">Korean Cosmetics</span>
            </a>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {["Routines", "Education", "About"].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`}>
                <a className="text-[11px] uppercase tracking-[0.2em] font-semibold text-muted-foreground hover:text-brand-pink transition-colors">
                  {item}
                </a>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
             <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-brand-pink">
                <Heart className="h-5 w-5" />
             </Button>
             <Button data-testid="button-shop" className="bg-foreground text-background hover:bg-brand-pink transition-colors px-6" asChild>
                <Link href="/products/dear-skin-starter-set">
                   <a className="text-[11px] uppercase tracking-[0.15em] font-bold">Shop The Edit</a>
                </Link>
             </Button>
          </div>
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
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
           <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-pink-soft -z-10 translate-x-1/4 skew-x-12 opacity-50" />
           <div className="ds-container">
              <div className="max-w-3xl">
                 <div className="flex items-center gap-3 mb-8">
                    <HeartIcon />
                    <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-brand-pink">Editor's Intention</span>
                 </div>
                 <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] tracking-tighter text-foreground mb-8">
                    Asian skincare, <br />
                    <span className="relative">
                       curated with heart.
                       <div className="absolute bottom-2 left-0 w-full h-2 bg-brand-pink/20 -z-10" />
                    </span>
                 </h1>
                 <div className="ds-editor-note mb-10 text-lg">
                    “Korean & Japanese skincare — selected like an editor, not an algorithm.”
                 </div>
                 <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl">
                    A selective edit of formulas chosen for performance, formulation, and skin compatibility. We edit, exclude, and simplify so you don't have to.
                 </p>
                 <div className="flex flex-wrap gap-4">
                    <Button size="lg" className="bg-foreground text-background px-10 h-14 rounded-none text-xs uppercase tracking-[0.2em] font-bold">
                       Explore The Collection
                    </Button>
                    <Button size="lg" variant="ghost" className="px-10 h-14 rounded-none text-xs uppercase tracking-[0.2em] font-bold border border-foreground/10">
                       Our Philosophy
                    </Button>
                 </div>
              </div>
           </div>
        </section>

        {/* STATEMENT 1 */}
        <div className="ds-divider-pink" />
        <section className="py-20 text-center bg-white">
           <div className="ds-container">
              <h3 className="font-serif text-4xl md:text-5xl italic tracking-tight text-foreground/80">
                 “Fewer products. Better skin.”
              </h3>
           </div>
        </section>
        <div className="ds-divider-pink" />

        {/* WHY ASIAN SKINCARE */}
        <section className="py-24 bg-brand-pink-soft/30">
          <div className="ds-container">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div className="relative">
                  <div className="aspect-[4/5] bg-muted overflow-hidden">
                     <div className="w-full h-full bg-gradient-to-br from-brand-pink/20 to-brand-pink/5 flex items-center justify-center">
                        <Heart className="h-32 w-32 text-brand-pink/20" />
                     </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-white p-8 shadow-xl max-w-xs border border-brand-pink/20">
                     <p className="text-sm italic font-serif leading-relaxed">
                        “We believe that skincare is a language of self-respect. We choose products that speak it fluently.”
                     </p>
                  </div>
               </div>
               <div>
                  <SectionHeading 
                     title="The Philosophy of Barrier Respect" 
                     subtitle="Asian skincare excels where others overwhelm. It's about formulation discipline, humectant layering, and innovation that respects the skin's biological boundary."
                  />
                  <div className="mt-12 space-y-8">
                     {[
                        { title: "Formulation Discipline", desc: "Balanced actives that perform without aggression." },
                        { title: "Barrier Focus", desc: "Hydration and lipids first. A strong barrier is a resilient one." },
                        { title: "Practical Innovation", desc: "Sunscreens and delivery systems designed for real life." }
                     ].map((item, i) => (
                        <div key={i} className="flex gap-4">
                           <div className="h-6 w-6 rounded-full bg-brand-pink/20 flex items-center justify-center flex-shrink-0 mt-1">
                              <HeartIcon />
                           </div>
                           <div>
                              <h4 className="font-bold text-sm uppercase tracking-widest mb-2">{item.title}</h4>
                              <p className="text-muted-foreground text-sm">{item.desc}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* SHOP BY CONCERN */}
        <section className="py-24 bg-white">
          <div className="ds-container">
            <SectionHeading 
               title="Shop by Intention" 
               subtitle="A starting point, not a rabbit hole. We've simplified the selection process into 5 core skin intentions."
            />
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
               {concerns.map((c) => (
                  <Link key={c.slug} href={`/products/${c.slug}`}>
                     <a className="group text-center">
                        <div className="aspect-square bg-brand-pink-soft rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-pink transition-colors">
                           <div className="text-foreground transition-transform group-hover:scale-110">{c.icon}</div>
                        </div>
                        <h4 className="font-serif text-xl mb-2 group-hover:text-brand-pink transition-colors">{c.title}</h4>
                        <div className="h-[1px] w-4 bg-brand-pink mx-auto mb-4 scale-x-0 group-hover:scale-x-100 transition-transform" />
                        <p className="text-xs text-muted-foreground line-clamp-2">{c.description}</p>
                     </a>
                  </Link>
               ))}
            </div>
          </div>
        </section>

        {/* STATEMENT 2 */}
        <div className="ds-divider-pink" />
        <section className="py-20 text-center bg-brand-pink-soft/20">
           <div className="ds-container">
              <h3 className="font-serif text-4xl md:text-5xl italic tracking-tight text-foreground/80">
                 “Compatibility over intensity.”
              </h3>
           </div>
        </section>
        <div className="ds-divider-pink" />

        {/* CURATED BRANDS */}
        <section className="py-24 bg-white">
          <div className="ds-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
               <SectionHeading 
                  title="The Curated Edit" 
                  subtitle="We only represent brands that pass our formulation audit. Six to eight names, chosen for consistent quality."
               />
               <Button variant="link" className="text-brand-pink hover:text-foreground p-0 h-auto font-bold uppercase tracking-widest text-xs">
                  View All Brands <ArrowRight className="h-4 w-4 ml-2" />
               </Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
               {brands.map((b, i) => (
                  <div key={i} className="group border-t border-brand-pink/20 pt-8">
                     <div className="flex justify-between items-start mb-4">
                        <h4 className="font-serif text-2xl">{b.name}</h4>
                        <span className="text-[10px] uppercase tracking-widest text-brand-pink font-bold">{b.region}</span>
                     </div>
                     <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{b.note}</p>
                     <div className="bg-brand-pink-soft p-4 rounded-sm">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-foreground mb-2 block">Why we picked this</span>
                        <p className="text-xs italic text-muted-foreground">{b.why}</p>
                     </div>
                  </div>
               ))}
            </div>
          </div>
        </section>

        {/* FEATURED ROUTINES */}
        <section className="py-24 bg-foreground text-background">
          <div className="ds-container">
             <div className="max-w-2xl mb-16">
                <div className="flex items-center gap-3 mb-6">
                   <Heart className="h-3 w-3 fill-brand-pink text-brand-pink" />
                   <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-brand-pink">Systemic Care</span>
                </div>
                <h2 className="font-serif text-4xl md:text-6xl tracking-tight mb-8">Systems, not hauls.</h2>
                <p className="text-lg text-background/60">
                   Each routine is a clean sequence with a specific reason behind every step. We don't sell products; we sell consistency.
                </p>
             </div>
             
             <div className="grid lg:grid-cols-2 gap-16">
                {routines.map((r, i) => (
                   <div key={i} className="relative group">
                      <div className="border border-background/10 p-10 hover:border-brand-pink transition-colors">
                         <div className="flex justify-between items-start mb-8">
                            <h3 className="font-serif text-3xl">{r.title}</h3>
                            <ArrowRight className="h-6 w-6 text-brand-pink group-hover:translate-x-2 transition-transform" />
                         </div>
                         <p className="text-background/50 mb-10">{r.for}</p>
                         <div className="space-y-4">
                            {r.steps.map((step, idx) => (
                               <div key={idx} className="flex items-center gap-4 text-xs uppercase tracking-widest font-bold">
                                  <span className="text-brand-pink">0{idx+1}</span>
                                  <span className="text-background/80">{step}</span>
                               </div>
                            ))}
                         </div>
                         <div className="mt-12 bg-white/5 p-6 border-l-2 border-brand-pink">
                            <span className="text-[10px] uppercase tracking-widest text-brand-pink mb-2 block">The Editor's Take</span>
                            <p className="text-sm italic text-background/70">“The perfect entry point for those seeking clarity without the risk of over-exfoliation.”</p>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-white pt-24 pb-12 border-t border-brand-pink/20">
         <div className="ds-container">
            <div className="grid lg:grid-cols-4 gap-16 mb-20">
               <div className="lg:col-span-1">
                  <Link href="/">
                     <a className="flex flex-col items-start mb-6">
                        <div className="flex items-center gap-1.5">
                           <span className="font-sans text-xl font-black tracking-tight uppercase">Dear Skin</span>
                           <Heart className="h-3 w-3 fill-brand-pink text-brand-pink" />
                        </div>
                        <span className="text-[8px] uppercase tracking-[0.3em] font-medium text-muted-foreground mt-1">Korean Cosmetics</span>
                     </a>
                  </Link>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                     A boutique edit of Korean and Japanese skincare. Curated with intention, heart, and clinical honesty.
                  </p>
               </div>
               <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-12">
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Curation</h5>
                     <ul className="space-y-4 text-sm text-muted-foreground">
                        <li><Link href="/routines"><a className="hover:text-brand-pink">Routines</a></Link></li>
                        <li><Link href="/education"><a className="hover:text-brand-pink">Education</a></Link></li>
                        <li><Link href="/about"><a className="hover:text-brand-pink">The Audit</a></Link></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Support</h5>
                     <ul className="space-y-4 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:text-brand-pink">Concierge</a></li>
                        <li><a href="#" className="hover:text-brand-pink">Shipping</a></li>
                        <li><a href="#" className="hover:text-brand-pink">Returns</a></li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="text-[10px] uppercase tracking-widest font-black mb-6">Contact</h5>
                     <ul className="space-y-4 text-sm text-muted-foreground">
                        <li><a href="#" className="hover:text-brand-pink">Journal</a></li>
                        <li><a href="#" className="hover:text-brand-pink">Instagram</a></li>
                        <li><a href="#" className="hover:text-brand-pink">Press</a></li>
                     </ul>
                  </div>
               </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-brand-pink/10 gap-6">
               <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">© 2026 Dear Skin. Curated with Heart.</p>
               <div className="flex gap-8">
                  <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-brand-pink">Privacy</a>
                  <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-brand-pink">Terms</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}
