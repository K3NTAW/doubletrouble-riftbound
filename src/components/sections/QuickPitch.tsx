import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Quote } from "lucide-react";

export function QuickPitch() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-12 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            The 30-Second Pitch
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Explain It <span className="text-gradient-orange">Quick</span>
          </h2>
        </AnimateIn>

        {/* Quote card */}
        <AnimateIn variant="scale" delay={100}>
          <div className="relative rounded-2xl border border-rift-orange/20 bg-card/40 p-8 backdrop-blur-sm glow-orange sm:p-12">
            <Quote className="absolute left-6 top-6 h-8 w-8 text-rift-orange/20 sm:left-8 sm:top-8 sm:h-10 sm:w-10" />

            <blockquote className="relative pt-6 text-center sm:pt-4">
              <p className="text-lg font-medium leading-relaxed text-foreground sm:text-xl md:text-2xl">
                &ldquo;Double Trouble is a Riftbound format where you play a{" "}
                <span className="text-rift-orange">60-card deck</span> with{" "}
                <span className="text-rift-orange">two legends</span> and up to{" "}
                <span className="text-rift-orange">two champions on the board</span>, play across{" "}
                <span className="text-rift-orange">three battlefields</span>, and need{" "}
                <span className="text-rift-orange">12 points</span> to win. Everything
                else works normally.&rdquo;
              </p>
            </blockquote>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              That&apos;s it. Under 30 seconds. Anyone can understand it.
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
