"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { clsx } from "clsx";

// --- Math Helpers for 3D Globe ---
const NUM_POINTS = 150;
const GLOBE_RADIUS = 120;

type Point3D = { x: number; y: number; z: number; id: number };

// Fibonacci Sphere Algorithm for even distribution
const generateSpherePoints = (n: number): Point3D[] => {
  const points: Point3D[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2; // y goes from 1 to -1
    const radius = Math.sqrt(1 - y * y); // radius at y
    const theta = phi * i; // golden angle increment

    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;

    points.push({ x: x * GLOBE_RADIUS, y: y * GLOBE_RADIUS, z: z * GLOBE_RADIUS, id: i });
  }
  return points;
};

// Generate random chaos points
const generateChaosPoints = (n: number): Point3D[] => {
  return Array.from({ length: n }).map((_, i) => ({
    x: (Math.random() - 0.5) * 400,
    y: (Math.random() - 0.5) * 400,
    z: (Math.random() - 0.5) * 400,
    id: i
  }));
};

export default function GlobeStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  // --- Globe State Logic ---
  // 0.0 - 0.2: Chaos (Red)
  // 0.2 - 0.4: Transition to Sphere (Blue)
  // 0.4 - 0.8: Rotating Sphere (Blue)
  // 0.8 - 1.0: Scale Up / Exit

  const spherePoints = useMemo(() => generateSpherePoints(NUM_POINTS), []);
  const chaosPoints = useMemo(() => generateChaosPoints(NUM_POINTS), []);

  // Rotation state
  const [rotation, setRotation] = useState(0);
  
  // Auto-rotate the sphere
  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      setRotation(r => r + 0.005);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Transforms
  const chaosOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const sphereOpacity = useTransform(smoothProgress, [0.15, 0.3], [0, 1]);
  const sphereScale = useTransform(smoothProgress, [0.3, 0.8, 1], [1, 1, 1.5]);
  const globeColor = useTransform(smoothProgress, [0.2, 0.3], ["#ef4444", "#3b82f6"]); // Red to Blue

  // Text Opacities - Make first text visible at start (0)
  const text1Opacity = useTransform(smoothProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const text2Opacity = useTransform(smoothProgress, [0.25, 0.4, 0.5], [0, 1, 0]);
  const text3Opacity = useTransform(smoothProgress, [0.5, 0.65, 0.75], [0, 1, 0]);
  const text4Opacity = useTransform(smoothProgress, [0.75, 0.9, 1], [0, 1, 0]);

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-slate-950 overflow-hidden">
      
      {/* --- STICKY GLOBE CONTAINER --- */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">
        
        {/* Background Glow */}
        <motion.div 
          style={{ opacity: sphereOpacity }}
          className="absolute inset-0 bg-blue-900/20 blur-[120px] pointer-events-none"
        />

        {/* The Globe Visualization */}
        <div className="relative w-[400px] h-[400px] flex items-center justify-center preserve-3d">
          
          {/* Chaos Layer */}
          <motion.div style={{ opacity: chaosOpacity }} className="absolute inset-0">
            {chaosPoints.map((p) => (
              <motion.div
                key={`chaos-${p.id}`}
                className="absolute w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                style={{
                  left: "50%",
                  top: "50%",
                  x: p.x,
                  y: p.y,
                  z: p.z,
                }}
              />
            ))}
            {/* Chaos Lines - Subtle connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible opacity-20">
               <motion.path 
                 d="M200 200 L100 100 M200 200 L300 300 M200 200 L100 300 M200 200 L300 100" 
                 stroke="#ef4444" 
                 strokeWidth="1"
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
               />
            </svg>
          </motion.div>

          {/* Ordered Sphere Layer */}
          <motion.div style={{ opacity: sphereOpacity, scale: sphereScale }} className="absolute inset-0">
            {spherePoints.map((p) => {
              // Rotate point around Y axis
              const rotatedX = p.x * Math.cos(rotation) - p.z * Math.sin(rotation);
              const rotatedZ = p.x * Math.sin(rotation) + p.z * Math.cos(rotation);
              
              // Simple perspective projection for scale/opacity
              const scale = (rotatedZ + 200) / 300; 
              const opacity = Math.max(0.1, (rotatedZ + 150) / 250);

              return (
                <motion.div
                  key={`sphere-${p.id}`}
                  className="absolute w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,1)]"
                  style={{
                    left: "50%",
                    top: "50%",
                    x: rotatedX,
                    y: p.y,
                    scale: Math.max(0, scale),
                    opacity: opacity,
                    backgroundColor: globeColor
                  }}
                />
              );
            })}
          </motion.div>

        </div>
      </div>

      {/* --- SCROLLING TEXT NARRATIVE --- */}
      {/* These elements scroll normally but are positioned absolutely over the sticky container in time */}
      
      <div className="absolute top-0 w-full h-full pointer-events-none">
        
        {/* Scene 1: The Problem */}
        <div className="h-screen flex items-center justify-center">
          <motion.div style={{ opacity: text1Opacity }} className="text-center max-w-2xl px-6">
            <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-6">
              Chaos.
            </h2>
            <p className="text-xl text-red-400 font-medium">
              Missed calls. Messy spreadsheets. Lost revenue.
            </p>
          </motion.div>
        </div>

        {/* Scene 2: The Agent */}
        <div className="h-screen flex items-center justify-center">
          <motion.div style={{ opacity: text2Opacity }} className="text-center max-w-2xl px-6">
            <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-6">
              Order.
            </h2>
            <p className="text-xl text-blue-400 font-medium">
              One AI voice. Infinite connections.
            </p>
          </motion.div>
        </div>

        {/* Scene 3: Capabilities */}
        <div className="h-screen flex items-center justify-center">
          <motion.div style={{ opacity: text3Opacity }} className="text-center max-w-2xl px-6">
            <h2 className="text-4xl md:text-6xl font-bold font-outfit text-white mb-6">
              It speaks like a human.
            </h2>
            <div className="bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-blue-500/30 text-left inline-block max-w-md">
              <p className="text-slate-300 mb-4">"Hi, I saw you were interested in the downtown condo. Are you looking to buy soon?"</p>
              <div className="flex items-center gap-2 text-green-400 text-sm font-mono">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Listening...
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scene 4: Results */}
        <div className="h-screen flex items-center justify-center">
          <motion.div style={{ opacity: text4Opacity }} className="text-center max-w-2xl px-6">
            <h2 className="text-5xl md:text-7xl font-bold font-outfit text-white mb-6">
              You just close.
            </h2>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-xs text-slate-500">Availability</div>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-white">10x</div>
                <div className="text-xs text-slate-500">Speed to Lead</div>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-xl border border-white/10">
                <div className="text-3xl font-bold text-white">0</div>
                <div className="text-xs text-slate-500">Missed Ops</div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

    </section>
  );
}
