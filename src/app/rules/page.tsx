import type { Metadata } from "next";
import { CoreRules } from "@/components/sections/CoreRules";
import { QuickPitch } from "@/components/sections/QuickPitch";
import { AnimateIn } from "@/components/ui/animate-in";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Core Rules",
  description:
    "The five rule changes that make Double Trouble unique. Learn everything you need to start playing this custom Riftbound format.",
};

export default function RulesPage() {
  return (
    <div className="animate-page-enter pt-16">
      <CoreRules />
      <QuickPitch />

      {/* Next page CTA */}
      <AnimateIn variant="fade-up" className="px-4 pb-24">
        <div className="mx-auto flex max-w-4xl items-center justify-between rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm">
          <div>
            <p className="text-sm text-muted-foreground">Next up</p>
            <p className="font-semibold">Design Philosophy</p>
          </div>
          <Link
            href="/philosophy"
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
