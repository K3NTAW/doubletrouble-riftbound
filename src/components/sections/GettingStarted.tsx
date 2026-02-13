import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";

const steps = [
  {
    number: "01",
    title: "Learn the Rules",
    description:
      "It's just a few changes: 60 cards, 2 legends, 2 champion spaces on the board, 3 battlefields, 12 points to win. Everything else stays the same.",
  },
  {
    number: "02",
    title: "Build a Deck",
    description:
      "Pick two legends that work together and fill your 60-card deck with champion units and cards that support their synergy.",
  },
  {
    number: "03",
    title: "Play a Game",
    description:
      "Play one full game with a friend. Don't worry about optimizing — just enjoy the experience and see what happens.",
  },
  {
    number: "04",
    title: "Discuss & Iterate",
    description:
      "Talk about what worked, what felt broken, what was fun. That feedback shapes the format's future.",
  },
];

export function GettingStarted() {
  return (
    <section id="start" className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-rift-darker/15 to-transparent" />

      <div className="relative mx-auto max-w-4xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-16 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            Getting Started
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Your <span className="text-gradient-orange">First Game</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Here&apos;s the recommended way to introduce Double Trouble to your
            playgroup.
          </p>
        </AnimateIn>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, i) => (
            <AnimateIn key={step.number} variant="fade-left" delay={i * 100}>
              <div className="group relative flex gap-6 rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-rift-orange/20 hover:bg-card/50">
                {/* Step number */}
                <div className="flex-shrink-0">
                  <span className="text-3xl font-bold text-rift-orange/30 transition-colors group-hover:text-rift-orange/60">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div>
                  <h3 className="mb-1 text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="pointer-events-none absolute -bottom-3 left-10 h-6 w-px bg-gradient-to-b from-border to-transparent" />
                )}
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
