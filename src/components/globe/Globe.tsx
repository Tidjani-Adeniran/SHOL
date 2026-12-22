"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

function GlobeFallback() {
  return (
    <div className="globe-fallback" aria-hidden="true">
      <Image
        src="/globe/earth-blue-marble-mobile.webp"
        alt=""
        fill
        sizes="(max-width: 820px) 100vw, 50vw"
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}

const GlobeCanvas = dynamic(() => import("./GlobeCanvas").then((m) => m.GlobeCanvas), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

export function Globe({ pauseLabel, playLabel }: { pauseLabel: string; playLabel: string }) {
  const [useStaticGlobe, setUseStaticGlobe] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setUseStaticGlobe(reducedMotion.matches);

    update();
    reducedMotion.addEventListener("change", update);

    return () => {
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="globe-wrap">
      {useStaticGlobe ? (
        <GlobeFallback />
      ) : (
        <GlobeCanvas pauseLabel={pauseLabel} playLabel={playLabel} />
      )}
    </div>
  );
}
