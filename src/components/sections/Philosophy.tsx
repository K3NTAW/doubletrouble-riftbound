import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Lightbulb, Puzzle, Smile } from "lucide-react";

const pillars = [
  {
    icon: Puzzle,
    title: "Synergy Over Raw Power",
    description:
      "In standard play, legends must be strong individually. In Double Trouble, a legend can be a support piece. Two weaker legends may combine into something incredible. Deckbuilding becomes an art of pairing.",
    color: "from-rift-orange/15 to-rift-orange/5",
    iconColor: "text-rift-orange",
    borderColor: "hover:border-rift-orange/30",
  },
  {
    icon: Lightbulb,
    title: "Simple Rule Changes",
    description:
      "Only five things change: deck size, champion count, legend count, battlefields, and victory points. That's it. If you can explain it in 30 seconds, anyone can try it. Simplicity is the design goal.",
    color: "from-rift-orange-light/15 to-rift-orange-light/5",
    iconColor: "text-rift-orange-light",
    borderColor: "hover:border-rift-orange-light/30",
  },
  {
    icon: Smile,
    title: "Fun First, Balance Later",
    description:
      "Double Trouble is designed to be fun immediately, tested in real games, and adjusted if needed. Balance isn't the first priority — playability and enjoyment are. If players are having fun, the format is working.",
    color: "from-rift-orange/15 to-rift-orange/5",
    iconColor: "text-rift-orange",
    borderColor: "hover:border-rift-orange/30",
  },
];

export function Philosophy() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-rift-darker/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-16 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            Design Philosophy
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Why <span className="text-gradient-orange">Double Trouble</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            The format was designed with three core ideas in mind — each one
            guides how rules were chosen and how the format should feel.
          </p>
        </AnimateIn>

        {/* Pillars */}
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, i) => (
            <AnimateIn key={pillar.title} variant="fade-up" delay={i * 120}>
              <div
                className={`group relative h-full rounded-xl border border-border/60 bg-card/30 p-8 backdrop-blur-sm transition-all duration-300 ${pillar.borderColor}`}
              >
                {/* Gradient background */}
                <div
                  className={`pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-b ${pillar.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-muted/50 ${pillar.iconColor}`}
                  >
                    <pillar.icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
