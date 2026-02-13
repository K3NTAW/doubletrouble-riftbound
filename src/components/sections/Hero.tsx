import { Badge } from "@/components/ui/badge";
import { Swords, Sparkles } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-rift-darker/80 via-background to-background" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-rift-orange/5 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/3 top-20 h-[300px] w-[400px] -translate-x-1/2 rounded-full bg-rift-orange/3 blur-[100px] animate-pulse-glow" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8">
        {/* Version badge */}
        <Badge
          variant="outline"
          className="animate-fade-in-up border-rift-orange/30 bg-rift-orange/5 px-4 py-1.5 text-sm text-rift-orange"
        >
          <Sparkles className="mr-1.5 h-3.5 w-3.5" />
          Version 1.0 — Custom Riftbound Format
        </Badge>

        {/* Title */}
        <div className="animate-fade-in-up animation-delay-100 opacity-0">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="text-gradient-orange">Double</span>{" "}
            <span className="text-foreground">Trouble</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="animate-fade-in-up animation-delay-200 max-w-2xl text-lg leading-relaxed text-muted-foreground opacity-0 sm:text-xl">
          A custom Riftbound format with{" "}
          <span className="font-medium text-foreground">two legends</span>,{" "}
          <span className="font-medium text-foreground">two champions on the board</span>, and{" "}
          <span className="font-medium text-foreground">three battlefields</span>.{" "}
          Bigger decks. Bolder strategies. More fun.
        </p>

        {/* Quick stat pills */}
        <div className="animate-fade-in-up animation-delay-300 flex flex-wrap items-center justify-center gap-3 opacity-0">
          <StatPill icon="🃏" label="60 Cards" />
          <StatPill icon="⚔️" label="2 Champions on Board" />
          <StatPill icon="👑" label="2 Legends" />
          <StatPill icon="🗺️" label="3 Battlefields" />
          <StatPill icon="🏆" label="12 Points to Win" />
        </div>

        {/* CTA */}
        <div className="animate-fade-in-up animation-delay-400 flex flex-col items-center gap-4 pt-4 opacity-0 sm:flex-row">
          <Link
            href="/rules"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-rift-orange px-8 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-rift-orange-light hover:shadow-lg hover:shadow-rift-orange/20"
          >
            <Swords className="h-4 w-4" />
            Learn the Rules
          </Link>
          <Link
            href="/interest"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-8 text-sm font-medium text-foreground transition-all hover:border-rift-orange/40 hover:bg-card"
          >
            I&apos;m Interested
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="h-8 w-5 rounded-full border-2 border-muted-foreground p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-muted-foreground" />
        </div>
      </div>
    </section>
  );
}

function StatPill({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:border-rift-orange/30 hover:bg-card">
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  );
}
