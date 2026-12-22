"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import { TextureLoader } from "three";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

const greetings = [
  { text: "Hello!", className: "g1", lang: "en", dir: "ltr" },
  { text: "Bonjour !", className: "g2", lang: "fr", dir: "ltr" },
  { text: "Hallo!", className: "g3", lang: "de", dir: "ltr" },
  { text: "¡Hola!", className: "g4", lang: "es", dir: "ltr" },
  { text: "Hoi!", className: "g5", lang: "nl", dir: "ltr" },
  { text: "Ciao!", className: "g6", lang: "it", dir: "ltr" },
  { text: "こんにちは！", className: "g7", lang: "ja", dir: "ltr" },
  { text: "مرحباً!", className: "g8", lang: "ar", dir: "rtl" },
] as const;

function Earth({ paused, mobile }: { paused: boolean; mobile: boolean }) {
  const ref = useRef<Group>(null);
  const frameTimer = useRef<number | null>(null);
  const invalidate = useThree((state) => state.invalidate);
  const texture = useLoader(TextureLoader, "/globe/earth-blue-marble.webp");

  useEffect(() => {
    if (paused || !mobile) {
      if (frameTimer.current !== null) {
        window.clearTimeout(frameTimer.current);
        frameTimer.current = null;
      }
      return;
    }

    invalidate();
    return () => {
      if (frameTimer.current !== null) {
        window.clearTimeout(frameTimer.current);
        frameTimer.current = null;
      }
    };
  }, [invalidate, mobile, paused]);

  useFrame((_, delta) => {
    if (paused || !ref.current) return;

    ref.current.rotation.y += Math.min(delta, 0.1) * 0.055;
    if (mobile && frameTimer.current === null) {
      frameTimer.current = window.setTimeout(() => {
        frameTimer.current = null;
        invalidate();
      }, 1000 / 30);
    }
  });

  return (
    <group ref={ref} rotation={[0.08, -1.25, -0.12]}>
      <Sphere args={[2.05, mobile ? 48 : 64, mobile ? 32 : 64]}>
        <meshStandardMaterial map={texture} roughness={0.72} metalness={0.02} />
      </Sphere>
      <Sphere args={[2.09, mobile ? 32 : 64, mobile ? 16 : 64]}>
        <meshBasicMaterial color="#9eb6d8" transparent opacity={0.10} wireframe />
      </Sphere>
    </group>
  );
}

export function GlobeCanvas({ pauseLabel, playLabel }: { pauseLabel: string; playLabel: string }) {
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches);
  const [cycle, setCycle] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(max-width: 820px)");
    const pauseForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setPaused(true);
    };
    const updateMobile = (event: MediaQueryListEvent) => setMobile(event.matches);
    const updatePageVisibility = () => setPageVisible(document.visibilityState === "visible");
    motionPreference.addEventListener("change", pauseForReducedMotion);
    viewport.addEventListener("change", updateMobile);
    document.addEventListener("visibilitychange", updatePageVisibility);

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
      : null;
    if (wrapRef.current) observer?.observe(wrapRef.current);

    return () => {
      motionPreference.removeEventListener("change", pauseForReducedMotion);
      viewport.removeEventListener("change", updateMobile);
      document.removeEventListener("visibilitychange", updatePageVisibility);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (paused || !visible || !pageVisible) return;
    const timer = window.setInterval(() => setCycle((current) => current + 1), 2600);
    return () => window.clearInterval(timer);
  }, [pageVisible, paused, visible]);

  const greetingStart = (cycle % (greetings.length / 2)) * 2;
  const selectedGreetings = greetings.slice(greetingStart, greetingStart + 2);
  const active = visible && pageVisible;

  return (
    <div className="globe-canvas" ref={wrapRef} data-paused={paused || !active}>
      {active && (
        <div className="globe-canvas-stage" aria-hidden="true">
          <Canvas dpr={mobile ? 1 : [1, 1.5]} frameloop={paused || mobile ? "demand" : "always"} camera={{ position:[0,0,6.4], fov:38 }} gl={{ alpha:true, antialias:!mobile, powerPreference:"low-power" }}>
            <ambientLight intensity={1.7}/>
            <directionalLight position={[4,3,5]} intensity={2.4}/>
            <Earth paused={paused || !active} mobile={mobile}/>
            <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.35} autoRotate={false}/>
          </Canvas>
        </div>
      )}
      <div className="greeting-layer" aria-hidden="true">
        {selectedGreetings.map((item) => (
          <span
            key={item.className}
            className={`globe-greeting ${item.className}`}
            lang={item.lang}
            dir={item.dir}
          >
            {item.text}
          </span>
        ))}
      </div>
      <button className="globe-pause" type="button" aria-label={paused ? playLabel : pauseLabel} onClick={() => setPaused(!paused)}>{paused ? playLabel : pauseLabel}</button>
    </div>
  );
}
