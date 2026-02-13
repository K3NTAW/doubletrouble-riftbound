"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { castVote } from "@/app/interest/actions";

/** Simple fingerprint based on browser properties */
function generateFingerprint(): string {
  if (typeof window === "undefined") return "";
  const nav = window.navigator;
  const raw = [
    nav.userAgent,
    nav.language,
    screen.width,
    screen.height,
    screen.colorDepth,
    new Date().getTimezoneOffset(),
  ].join("|");

  // Simple hash
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    const char = raw.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(36);
}

export function VoteButton({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);
  const [voted, setVoted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Check localStorage on mount to see if user already voted
  useEffect(() => {
    const hasVoted = localStorage.getItem("dt-voted");
    if (hasVoted) {
      setVoted(true);
    }
  }, []);

  async function handleVote() {
    if (voted || loading) return;
    setLoading(true);

    try {
      const fingerprint = generateFingerprint();
      const result = await castVote(fingerprint);

      if (result.alreadyVoted) {
        setVoted(true);
        localStorage.setItem("dt-voted", "true");
        setMessage("You've already voted!");
      } else if (result.success) {
        setVoted(true);
        setCount((prev) => prev + 1);
        localStorage.setItem("dt-voted", "true");
        setMessage("Thanks for your vote!");
      }
    } catch {
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        onClick={handleVote}
        disabled={voted || loading}
        className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-semibold transition-all ${
          voted
            ? "cursor-default border border-rift-orange/30 bg-rift-orange/10 text-rift-orange"
            : "bg-rift-orange text-white hover:scale-105 hover:bg-rift-orange-light hover:shadow-lg hover:shadow-rift-orange/20"
        } ${loading ? "animate-pulse" : ""}`}
      >
        <Heart className={`h-4 w-4 ${voted ? "fill-rift-orange" : ""}`} />
        {voted ? "Voted!" : loading ? "Voting..." : "I'd Play This"}
      </button>

      {/* Live vote count */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-2xl font-bold text-rift-orange">{count}</span>
        <span className="text-muted-foreground">
          {count === 1 ? "player" : "players"} interested
        </span>
      </div>

      {message && (
        <p className="text-xs text-muted-foreground animate-fade-in-up">{message}</p>
      )}
    </div>
  );
}

