import React, { useEffect, useState } from "react";
import { QuoteCover } from "./FeaturedQuotes.jsx";
import { coverSequenceForDay } from "./featured-quotes.mjs";
import { msUntilQuoteDay } from "./quotes.mjs";

function useDailyCovers() {
  const [covers, setCovers] = useState(coverSequenceForDay);
  useEffect(() => {
    let timeout;
    function sync() {
      const now = new Date();
      setCovers(coverSequenceForDay(now));
      clearTimeout(timeout);
      // Reconcile wake/sleep, background throttling and device clock changes.
      timeout = window.setTimeout(sync, Math.max(25, Math.min(msUntilQuoteDay(now) + 15, 60_000)));
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);
  return covers;
}

function ShortCover({ quote, palette, last }) {
  const [first, second, english] = quote;
  return (
    <article className={`quote-screen ${palette}`}>
      <div className="quote-lockup">
        <h2 className="quote-zh">
          <span className="quote-first">{first}</span>
          <span className="quote-second" data-long={second.length > 6 ? "true" : undefined}>{second}</span>
        </h2>
        <p className="quote-en" lang="en">{english}</p>
      </div>
      {last && (
        <a
          className="screen-link screen-link-start"
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          回到顶部 ↑
        </a>
      )}
      <a className="screen-link" href="#/records">进入</a>
    </article>
  );
}

export function Cover() {
  const covers = useDailyCovers();
  return (
    <main className="cover-page editorial-page mixed-covers" aria-label="魔方名人名言封面">
      {covers.map((entry, index) => {
        const palette = index === 0 ? "" : `palette-${(index - 1) % 5}`;
        return entry.kind === "featured"
          ? <QuoteCover key={entry.quote.id} quote={entry.quote} inFeed first={index === 0} palette={palette} />
          : <ShortCover key={entry.quote[0] + entry.quote[1]} quote={entry.quote} palette={palette} last={index === covers.length - 1} />;
      })}
    </main>
  );
}
