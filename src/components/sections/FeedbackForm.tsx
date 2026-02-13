"use client";

import { useState, useRef } from "react";
import { MessageCircle, Send, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitFeedback } from "@/app/interest/actions";

export function FeedbackForm() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");

    try {
      const result = await submitFeedback(formData);

      if (result.success) {
        setSubmitted(true);
        formRef.current?.reset();
        // Reset after a few seconds so they can submit again
        setTimeout(() => {
          setSubmitted(false);
          setOpen(false);
        }, 3000);
      } else {
        setError(result.error || "Something went wrong.");
      }
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-8 text-sm font-medium text-foreground transition-all hover:border-rift-orange/40 hover:bg-card"
      >
        <MessageCircle className="h-4 w-4" />
        Give Feedback
      </button>
    );
  }

  if (submitted) {
    return (
      <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-xl border border-green-500/30 bg-green-500/5 p-6 animate-fade-in-up">
        <CheckCircle className="h-8 w-8 text-green-500" />
        <p className="text-sm font-medium text-green-400">
          Thank you for your feedback!
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="flex w-full max-w-md flex-col gap-3 rounded-xl border border-border/60 bg-card/30 p-6 backdrop-blur-sm animate-fade-in-up"
    >
      <p className="mb-1 text-sm font-medium text-foreground">
        Share your thoughts
      </p>

      <Input
        name="name"
        placeholder="Your name (optional)"
        className="border-border/60 bg-background/50 placeholder:text-muted-foreground/50"
        maxLength={50}
      />

      <Textarea
        name="message"
        placeholder="What do you think about Double Trouble? Any suggestions?"
        className="min-h-[100px] resize-none border-border/60 bg-background/50 placeholder:text-muted-foreground/50"
        required
        minLength={3}
        maxLength={1000}
      />

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex items-center gap-2">
        <button
          type="submit"
          disabled={loading}
          className={`inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-rift-orange px-6 text-sm font-semibold text-white transition-all hover:bg-rift-orange-light ${
            loading ? "animate-pulse" : ""
          }`}
        >
          <Send className="h-3.5 w-3.5" />
          {loading ? "Sending..." : "Send Feedback"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

