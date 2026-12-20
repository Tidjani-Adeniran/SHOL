"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Sphere } from "@react-three/drei";
import { TextureLoader } from "three";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

const greetings = [
  { text:"Hello!", className:"g1", dir:"ltr" },
  { text:"Bonjour !", className:"g2", dir:"ltr" },
  { text:"Hallo!", className:"g3", dir:"ltr" },
  { text:"¡Hola!", className:"g4", dir:"ltr" },
  { text:"Hoi!", className:"g5", dir:"ltr" },
  { text:"Ciao!", className:"g6", dir:"ltr" },
  { text:"こんにちは！", className:"g7", dir:"ltr" },
  { text:"مرحبا!", className:"g8", dir:"rtl" },
] as const;

function Earth({ paused }: { paused: boolean }) {
  const ref = useRef<Group>(null);
  const texture = useLoader(TextureLoader, "/globe/earth-blue-marble.jpg");
  useFrame((_, delta) => {
    if (!paused && ref.current) ref.current.rotation.y += delta * 0.055;
  });
  return (
    <group ref={ref} rotation={[0.08, -1.25, -0.12]}>
      <Sphere args={[2.05, 64, 64]}>
        <meshStandardMaterial map={texture} roughness={0.72} metalness={0.02} />
      </Sphere>
      <Sphere args={[2.09, 64, 64]}>
        <meshBasicMaterial color="#9eb6d8" transparent opacity={0.10} wireframe />
      </Sphere>
    </group>
  );
}

export function GlobeCanvas() {
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(true);
  const [cycle, setCycle] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrapRef.current) observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setCycle((v) => v + 1), 2600);
    return () => window.clearInterval(timer);
  }, [paused]);

  const selected = greetings.slice((cycle * 2) % greetings.length, ((cycle * 2) % greetings.length) + 2).length === 2
    ? greetings.slice((cycle * 2) % greetings.length, ((cycle * 2) % greetings.length) + 2)
    : [greetings[(cycle * 2) % greetings.length], greetings[0]];

  return (
    <div className="globe-canvas" ref={wrapRef}>
      {visible && <Canvas dpr={[1,1.5]} camera={{ position:[0,0,6.4], fov:38 }} gl={{ alpha:true, antialias:true }}>
        <ambientLight intensity={1.7}/>
        <directionalLight position={[4,3,5]} intensity={2.4}/>
        <Earth paused={paused}/>
        <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.35} autoRotate={false}/>
      </Canvas>}
      <div className="greeting-layer" aria-hidden="true">
        {selected.map((item, index) => <span key={`${item.text}-${index}`} className={`globe-greeting ${item.className}`} dir={item.dir}>{item.text}</span>)}
      </div>
      <button className="globe-pause" type="button" onClick={() => setPaused(!paused)}>{paused ? "Play globe" : "Pause globe"}</button>
    </div>
  );
}
