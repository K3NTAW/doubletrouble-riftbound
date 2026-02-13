"use client";

import { useState } from "react";
import { Share2, Check } from "lucide-react";

export function ShareButton() {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: "Double Trouble – A Riftbound Custom Format",
      text: "Check out Double Trouble — a custom Riftbound format with 2 legends, 60 cards, 3 battlefields, and 12 points to win!",
      url: typeof window !== "undefined" ? window.location.origin : "",
    };

    // Try native share first (mobile)
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or not supported — fall through to clipboard
      }
    }

    // Fallback: copy link to clipboard
    try {
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  }

  return (
    <button
      onClick={handleShare}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-8 text-sm font-medium text-foreground transition-all hover:border-rift-orange/40 hover:bg-card"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-green-400" />
          Link Copied!
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          Share
        </>
      )}
    </button>
  );
}

