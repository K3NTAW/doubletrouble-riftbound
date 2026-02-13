import { Badge } from "@/components/ui/badge";
import { AnimateIn } from "@/components/ui/animate-in";
import { MessageSquare } from "lucide-react";

interface FeedbackItem {
  id: string;
  name: string;
  message: string;
  createdAt: Date;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

export function FeedbackList({ feedback }: { feedback: FeedbackItem[] }) {
  if (feedback.length === 0) {
    return (
      <AnimateIn variant="fade-up" className="px-4 py-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex flex-col items-center gap-3 rounded-xl border border-border/40 bg-card/20 p-8">
            <MessageSquare className="h-8 w-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">
              No feedback yet. Be the first to share your thoughts!
            </p>
          </div>
        </div>
      </AnimateIn>
    );
  }

  return (
    <section className="px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <AnimateIn variant="fade-up" className="mb-8 text-center">
          <Badge
            variant="outline"
            className="mb-4 border-rift-orange/30 bg-rift-orange/5 text-rift-orange"
          >
            <MessageSquare className="mr-1.5 h-3.5 w-3.5" />
            Community Feedback
          </Badge>
          <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
            What Players Are <span className="text-gradient-orange">Saying</span>
          </h3>
        </AnimateIn>

        <div className="grid gap-4 sm:grid-cols-2">
          {feedback.map((item, i) => (
            <AnimateIn key={item.id} variant="fade-up" delay={i * 80}>
              <div className="group rounded-xl border border-border/60 bg-card/30 p-5 backdrop-blur-sm transition-all duration-300 hover:border-rift-orange/20 hover:bg-card/50">
                <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{item.message}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground/80">
                    — {item.name}
                  </span>
                  <span className="text-xs text-muted-foreground/50">
                    {timeAgo(item.createdAt)}
                  </span>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}

