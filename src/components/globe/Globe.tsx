"use client";

import dynamic from "next/dynamic";
import Image from "next/image";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas").then((m) => m.GlobeCanvas), {
  ssr: false,
  loading: () => <div className="globe-fallback"><Image src="/globe/earth-blue-marble.jpg" alt="" fill sizes="(max-width: 820px) 100vw, 50vw" /><span className="globe-greeting">Hello!</span></div>,
});

export function Globe() {
  return <div className="globe-wrap"><GlobeCanvas /></div>;
}
