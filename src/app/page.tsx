import { Hero } from "@/components/sections/Hero";
import { AnimateIn } from "@/components/ui/animate-in";
import Link from "next/link";
import { BookOpen, Lightbulb, Rocket, Heart } from "lucide-react";

const pages = [
  {
    icon: BookOpen,
    title: "Core Rules",
    description:
      "The five changes that make Double Trouble unique. Everything you need to know to start playing.",
    href: "/rules",
  },
  {
    icon: Lightbulb,
    title: "Design Philosophy",
    description:
      "Why Double Trouble exists, how it changes the game, and the ideas that drive the format.",
    href: "/philosophy",
  },
  {
    icon: Rocket,
    title: "Get Started",
    description:
      "Step-by-step guide to your first game, plus who the format is designed for.",
    href: "/get-started",
  },
  {
    icon: Heart,
    title: "Interested?",
    description:
      "Let us know if you'd play Double Trouble. Your feedback shapes the format's future.",
    href: "/interest",
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Explore section — links to all pages */}
      <section className="relative px-4 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <AnimateIn variant="fade-up" className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Explore <span className="text-gradient-orange">the Format</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Dive deeper into Double Trouble — learn the rules, understand the
              philosophy, and get ready to play.
            </p>
          </AnimateIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {pages.map((page, i) => (
              <AnimateIn key={page.href} variant="fade-up" delay={i * 100}>
                <Link
                  href={page.href}
                  className="group flex gap-5 rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-rift-orange/30 hover:bg-card/50 hover:glow-orange"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-rift-orange transition-colors group-hover:border-rift-orange/30 group-hover:bg-rift-orange/10">
                    <page.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold transition-colors group-hover:text-rift-orange">
                      {page.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {page.description}
                    </p>
                  </div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
