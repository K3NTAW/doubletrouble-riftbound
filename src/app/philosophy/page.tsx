import type { Metadata } from "next";
import { Philosophy } from "@/components/sections/Philosophy";
import { GameplayImpact } from "@/components/sections/GameplayImpact";
import { AnimateIn } from "@/components/ui/animate-in";
import Link from "next/link";
import { ArrowRight, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Design Philosophy",
  description:
    "Why Double Trouble exists, how it changes the game, and the design ideas that drive this custom Riftbound format.",
};

export default function PhilosophyPage() {
  return (
    <div className="animate-page-enter pt-16">
      <Philosophy />
      <GameplayImpact />

      {/* Navigation CTAs */}
      <AnimateIn variant="fade-up" className="px-4 pb-24">
        <div className="mx-auto flex max-w-4xl items-center justify-between rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm">
          <Link
            href="/rules"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:border-rift-orange/40 hover:bg-card"
          >
            <ArrowLeft className="h-4 w-4" />
            Rules
          </Link>
          <div className="hidden text-center sm:block">
            <p className="text-sm text-muted-foreground">Next up</p>
            <p className="font-semibold">Get Started</p>
          </div>
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 rounded-full bg-rift-orange px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-rift-orange-light hover:shadow-md hover:shadow-rift-orange/20"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </AnimateIn>
    </div>
  );
}
