import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Heart } from "lucide-react";
import { VoteButton } from "@/components/sections/VoteButton";
import { FeedbackForm } from "@/components/sections/FeedbackForm";
import { ShareButton } from "@/components/sections/ShareButton";

interface InterestCTAProps {
  voteCount: number;
}

export function InterestCTA({ voteCount }: InterestCTAProps) {
  return (
    <section id="interest" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Main CTA card */}
        <AnimateIn variant="scale">
          <div className="relative overflow-hidden rounded-2xl border border-rift-orange/20 bg-gradient-to-br from-card via-card/80 to-rift-darker/40 p-8 text-center backdrop-blur-sm sm:p-12 md:p-16">
            {/* Background glow */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-rift-orange/10 blur-[80px]" />

            <div className="relative">
              <Badge
                variant="outline"
                className="mb-6 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
              >
                <Heart className="mr-1.5 h-3.5 w-3.5" />
                Community
              </Badge>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                <span className="text-gradient-orange">Interested?</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                Double Trouble is a community-driven format. Your interest,
                feedback, and games are what will shape its future. Let us know if
                you&apos;d play it.
              </p>

              {/* Action area */}
              <div className="mt-10 flex flex-col items-center gap-6">
                {/* Vote button with live count */}
                <VoteButton initialCount={voteCount} />

                {/* Feedback + Share row */}
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                  <FeedbackForm />
                  <ShareButton />
                </div>
              </div>

              {/* Subtle note */}
              <p className="mt-8 text-xs text-muted-foreground/60">
                This format is in v1.0 — your feedback will directly influence
                future versions.
              </p>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
