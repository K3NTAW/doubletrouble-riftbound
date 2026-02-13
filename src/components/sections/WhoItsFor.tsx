import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Users, Beaker, PartyPopper, Video } from "lucide-react";

const audiences = [
  {
    icon: Users,
    title: "Casual Players",
    description:
      "A relaxed format that encourages experimentation over competition. Perfect for game nights with friends.",
  },
  {
    icon: Beaker,
    title: "Experimental Builders",
    description:
      "If you love trying unusual card combos and finding hidden synergies, Double Trouble is your playground.",
  },
  {
    icon: PartyPopper,
    title: "Community Events",
    description:
      "A great format for local game store events, community tournaments, and friendly leagues.",
  },
  {
    icon: Video,
    title: "Content Creators",
    description:
      "Test champion pairs, build budget decks, explore legend combos — Double Trouble is a content engine.",
  },
];

export function WhoItsFor() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-rift-darker/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-16 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            Who It&apos;s For
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Made for <span className="text-gradient-orange">Everyone</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Whether you&apos;re a casual player, a deckbuilding enthusiast, or a
            content creator — Double Trouble has something for you.
          </p>
        </AnimateIn>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, i) => (
            <AnimateIn key={audience.title} variant="fade-up" delay={i * 100}>
              <div className="group flex h-full flex-col items-center rounded-xl border border-border/60 bg-card/30 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-rift-orange/20 hover:bg-card/50">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-muted/50 text-rift-orange transition-colors group-hover:border-rift-orange/30 group-hover:bg-rift-orange/10">
                  <audience.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-semibold">{audience.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
