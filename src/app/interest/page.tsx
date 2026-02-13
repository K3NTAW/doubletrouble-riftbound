import type { Metadata } from "next";
import { InterestCTA } from "@/components/sections/InterestCTA";
import { FeedbackList } from "@/components/sections/FeedbackList";
import { AnimateIn } from "@/components/ui/animate-in";
import { getVoteCount, getFeedback } from "@/app/interest/actions";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Interested?",
  description:
    "Let us know if you'd play Double Trouble. Your feedback shapes the future of this custom Riftbound format.",
};

// This page needs to be dynamic so it always shows fresh data
export const dynamic = "force-dynamic";

export default async function InterestPage() {
  const [voteCount, feedback] = await Promise.all([
    getVoteCount(),
    getFeedback(),
  ]);

  return (
    <div className="animate-page-enter pt-16">
      <InterestCTA voteCount={voteCount} />
      <FeedbackList feedback={feedback} />

      {/* Back navigation */}
      <AnimateIn variant="fade-up" className="px-4 pb-24">
        <div className="mx-auto flex max-w-4xl items-center justify-between rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm">
          <Link
            href="/get-started"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:border-rift-orange/40 hover:bg-card"
          >
            <ArrowLeft className="h-4 w-4" />
            Get Started
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-rift-orange px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-rift-orange-light hover:shadow-md hover:shadow-rift-orange/20"
          >
            Back to Home
          </Link>
        </div>
      </AnimateIn>
    </div>
  );
}
