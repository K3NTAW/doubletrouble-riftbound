import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { AnimateIn } from "@/components/ui/animate-in";

export function Footer() {
  return (
    <footer className="relative px-4 pb-12 pt-8">
      <div className="mx-auto max-w-6xl">
        <Separator className="mb-8 opacity-40" />

        <AnimateIn variant="fade" className="flex flex-col items-center gap-4 text-center">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <span className="text-lg font-bold">
              <span className="text-gradient-orange">Double</span>{" "}
              <span className="text-foreground">Trouble</span>
            </span>
            <span className="text-xs text-muted-foreground">v1.0</span>
          </Link>

          <p className="max-w-md text-sm text-muted-foreground">
            A custom Riftbound format designed for creativity, synergy, and fun.
            Not affiliated with official Riftbound channels.
          </p>

          <div className="flex items-center gap-6 text-xs text-muted-foreground/60">
            <Link href="/rules" className="transition-colors hover:text-foreground">
              Rules
            </Link>
            <Link href="/philosophy" className="transition-colors hover:text-foreground">
              Philosophy
            </Link>
            <Link href="/get-started" className="transition-colors hover:text-foreground">
              Get Started
            </Link>
            <Link href="/interest" className="transition-colors hover:text-foreground">
              Interested?
            </Link>
          </div>

          <p className="text-xs text-muted-foreground/40">
            © {new Date().getFullYear()} Double Trouble Format. Made with ❤️ for
            the Riftbound community.
          </p>
        </AnimateIn>
      </div>
    </footer>
  );
}
