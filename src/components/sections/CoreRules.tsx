import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { Layers, Crown, Swords, Map, Trophy, type LucideIcon } from "lucide-react";

interface Rule {
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string;
  color: string;
}

const rules: Rule[] = [
  {
    icon: Layers,
    title: "60-Card Decks",
    description:
      "Larger decks mean more room for synergy, tech cards, and creative builds. Consistency changes, but so does possibility.",
    badge: "Deckbuilding",
    color: "text-rift-orange",
  },
  {
    icon: Swords,
    title: "2 Champions on Board",
    description:
      "You can run as many champion units in your deck as you want, but with two legends you get two champion spaces — meaning up to two champions on the board at once.",
    badge: "Gameplay",
    color: "text-rift-orange-light",
  },
  {
    icon: Crown,
    title: "2 Legends",
    description:
      "Use two legends instead of one. Suddenly, underplayed legends become powerful support pieces for stronger partners.",
    badge: "Deckbuilding",
    color: "text-rift-orange",
  },
  {
    icon: Map,
    title: "3 Battlefields",
    description:
      "A wider board means more positioning decisions. Divide your attention, control key zones, and outmaneuver opponents.",
    badge: "Gameplay",
    color: "text-rift-orange-light",
  },
  {
    icon: Trophy,
    title: "12 Points to Win",
    description:
      "A higher victory threshold means longer, more strategic games where comebacks are real and decisions matter more.",
    badge: "Gameplay",
    color: "text-rift-orange",
  },
];

function RuleCard({ rule, delay = 0 }: { rule: Rule; delay?: number }) {
  return (
    <AnimateIn variant="fade-up" delay={delay}>
      <Card className="group relative h-full overflow-hidden border-border/60 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-rift-orange/30 hover:glow-orange">
        {/* Subtle gradient overlay on hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rift-orange/0 to-rift-orange/0 transition-all duration-300 group-hover:from-rift-orange/[0.03] group-hover:to-transparent" />

        <CardHeader className="pb-3">
          <div className="mb-3 flex items-center justify-between">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-muted/50 ${rule.color} transition-colors group-hover:border-rift-orange/30`}
            >
              <rule.icon className="h-5 w-5" />
            </div>
            <Badge variant="secondary" className="text-xs">
              {rule.badge}
            </Badge>
          </div>
          <CardTitle className="text-xl">{rule.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-sm leading-relaxed">
            {rule.description}
          </CardDescription>
        </CardContent>
      </Card>
    </AnimateIn>
  );
}

export function CoreRules() {
  return (
    <section id="rules" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <AnimateIn variant="fade-up" className="mb-16 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            Core Rules
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            What&apos;s <span className="text-gradient-orange">Different</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Double Trouble changes just five things. Everything else follows
            standard Riftbound rules — runes, turns, actions, reactions, and
            combat all work exactly the same.
          </p>
        </AnimateIn>

        {/* Rules grid — top row: 3 cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rules.slice(0, 3).map((rule, i) => (
            <RuleCard key={rule.title} rule={rule} delay={i * 100} />
          ))}
        </div>

        {/* Bottom row: 2 cards centered */}
        <div className="mx-auto mt-4 grid max-w-full gap-4 sm:grid-cols-2 lg:max-w-[66.666%]">
          {rules.slice(3).map((rule, i) => (
            <RuleCard key={rule.title} rule={rule} delay={(i + 3) * 100} />
          ))}
        </div>

        {/* Unchanged rules callout */}
        <AnimateIn variant="fade-up" delay={500}>
          <div className="mt-12 rounded-xl border border-border/60 bg-card/30 p-6 text-center backdrop-blur-sm">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                Everything else stays the same.
              </span>{" "}
              Rune rules, turn structure, action and reaction rules, and combat
              rules are all unchanged. If you know Riftbound, you already know 95%
              of Double Trouble.
            </p>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
