import React, { lazy, Suspense, useEffect, useState } from "react";
import { Cover } from "./Cover.jsx";
import FeaturedQuotePage from "./FeaturedQuotes.jsx";
import { resolveFeaturedRoute } from "./featured-quotes.mjs";
import "./jiangy.css";

const JiangyRecords = lazy(() => import("./JiangyRecords.jsx"));
const SourcesGuide = lazy(() => import("./SourcesGuide.jsx"));
const currentRoute = () => window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);

export function App() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    function sync() {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const match = resolveFeaturedRoute(route);
  if (!route.length || match?.page === "daily") return <Cover />;
  if (match) return <FeaturedQuotePage key={route.join("/")} match={match} />;
  if (route[0] === "sources") {
    return (
      <Suspense fallback={<main className="jiangy-page"><p className="sr-only" role="status">正在打开赛事体系说明</p></main>}>
        <SourcesGuide />
      </Suspense>
    );
  }
  return (
    <Suspense fallback={<main className="jiangy-page"><p className="sr-only" role="status">正在打开成绩页</p></main>}>
      <JiangyRecords />
    </Suspense>
  );
}
