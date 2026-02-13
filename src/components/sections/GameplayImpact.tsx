import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Separator } from "@/components/ui/separator";

const impacts = [
  {
    category: "Deckbuilding",
    items: [
      "Champion synergy becomes a central focus of every deck",
      "Support effects and combo enablers gain new value",
      "Deck consistency shifts — more room for tech choices",
      "Underplayed legends find new life as powerful support pieces",
    ],
  },
  {
    category: "Battlefield Strategy",
    items: [
      "Three battlefields force you to divide attention and resources",
      "Positioning becomes a deeper, more meaningful decision",
      "Control strategies become more interesting with wider boards",
      "Zone control and flanking strategies become viable",
    ],
  },
  {
    category: "Game Pacing",
    items: [
      "Larger decks and higher point totals create longer, richer games",
      "More decision points lead to more strategic depth",
      "Comebacks are more possible with more battlefield presence",
      "Matches feel more like epic battles than quick skirmishes",
    ],
  },
];

export function GameplayImpact() {
  return (
    <section id="gameplay" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-16 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            Gameplay Impact
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            How It <span className="text-gradient-orange">Changes the Game</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Double Trouble doesn&apos;t just add more cards — it fundamentally
            changes how you think about building decks, choosing targets, and
            winning games.
          </p>
        </AnimateIn>

        {/* Impact grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {impacts.map((impact, colIdx) => (
            <AnimateIn key={impact.category} variant="fade-up" delay={colIdx * 120}>
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold">{impact.category}</h3>
                  <Separator className="flex-1" />
                </div>

                <ul className="space-y-3">
                  {impact.items.map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rift-orange/60" />
                      <span className="leading-relaxed text-muted-foreground">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
