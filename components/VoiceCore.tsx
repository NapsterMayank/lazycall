"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function VoiceCore() {
  const pointsRef = useRef<THREE.Points>(null);
  const mouse = useRef([0, 0]);

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current = [
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1,
      ];
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const COUNT = 4000; // Total particles
  const RADIUS = 4;

  // Generate positions for all 12 states
  const [positions, colors, spherePositions, teamPositions, buyerPositions, neuralPositions, streamPositions, gridPositions, globePositions, chartPositions, resultPositions, processPositions, housePositions, galaxyPositions] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const spherePos = new Float32Array(COUNT * 3);
    const teamPos = new Float32Array(COUNT * 3);
    const buyerPos = new Float32Array(COUNT * 3);
    const neuralPos = new Float32Array(COUNT * 3);
    const streamPos = new Float32Array(COUNT * 3);
    const gridPos = new Float32Array(COUNT * 3);
    const globePos = new Float32Array(COUNT * 3);
    const chartPos = new Float32Array(COUNT * 3);
    const resultPos = new Float32Array(COUNT * 3);
    const processPos = new Float32Array(COUNT * 3);
    const housePos = new Float32Array(COUNT * 3);
    const galaxyPos = new Float32Array(COUNT * 3);
    const cols = new Float32Array(COUNT * 3);
    const color = new THREE.Color();

    for (let i = 0; i < COUNT; i++) {
      // 1. Initial Positions (Team/Buyer)
      const isTeam = i < COUNT / 2;
      teamPos[i * 3] = -6 + (Math.random() - 0.5) * 3;
      teamPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      teamPos[i * 3 + 2] = (Math.random() - 0.5) * 3;

      buyerPos[i * 3] = 6 + (Math.random() - 0.5) * 3;
      buyerPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      buyerPos[i * 3 + 2] = (Math.random() - 0.5) * 3;

      pos[i * 3] = isTeam ? teamPos[i * 3] : buyerPos[i * 3];
      pos[i * 3 + 1] = isTeam ? teamPos[i * 3 + 1] : buyerPos[i * 3 + 1];
      pos[i * 3 + 2] = isTeam ? teamPos[i * 3 + 2] : buyerPos[i * 3 + 2];

      // 2. Sphere Positions (Solution)
      const phi = Math.acos(-1 + (2 * i) / COUNT);
      const theta = Math.sqrt(COUNT * Math.PI) * phi;
      spherePos[i * 3] = RADIUS * Math.cos(theta) * Math.sin(phi);
      spherePos[i * 3 + 1] = RADIUS * Math.sin(theta) * Math.sin(phi);
      spherePos[i * 3 + 2] = RADIUS * Math.cos(phi);

      // 3. Neural Positions (Intelligence) - Dense Core + Tendrils
      const r = Math.pow(Math.random(), 1/3) * RADIUS * 1.5; // Solid sphere
      const theta2 = Math.random() * Math.PI * 2;
      const phi2 = Math.acos(2 * Math.random() - 1);
      neuralPos[i * 3] = r * Math.sin(phi2) * Math.cos(theta2);
      neuralPos[i * 3 + 1] = r * Math.sin(phi2) * Math.sin(theta2);
      neuralPos[i * 3 + 2] = r * Math.cos(phi2);

      // 4. Stream Positions (Integration) - Flowing Pipe
      streamPos[i * 3] = (i / COUNT - 0.5) * 20; // Long X
      streamPos[i * 3 + 1] = Math.sin(i * 0.1) * 0.5 + (Math.random() - 0.5); // Wavy Y
      streamPos[i * 3 + 2] = Math.cos(i * 0.1) * 0.5 + (Math.random() - 0.5); // Wavy Z

      // 5. Grid Positions (Scale) - Wide Flat Network
      gridPos[i * 3] = (Math.random() - 0.5) * 30;
      gridPos[i * 3 + 1] = (Math.random() - 0.5) * 1;
      gridPos[i * 3 + 2] = (Math.random() - 0.5) * 30;

      // 6. Globe Positions (Global) - Hollow Sphere Surface
      // Reuse sphere math but strictly on surface
      globePos[i * 3] = RADIUS * 2 * Math.cos(theta) * Math.sin(phi);
      globePos[i * 3 + 1] = RADIUS * 2 * Math.sin(theta) * Math.sin(phi);
      globePos[i * 3 + 2] = RADIUS * 2 * Math.cos(phi);

      // 7. Chart Positions (Analytics) - Bar Chart
      const barIndex = i % 5; // 5 bars
      const barX = (barIndex - 2) * 2;
      const barHeight = (barIndex + 1) * 1.5; // Rising bars
      const yInBar = Math.random() * barHeight - (barHeight / 2);
      chartPos[i * 3] = barX + (Math.random() - 0.5);
      chartPos[i * 3 + 1] = yInBar;
      chartPos[i * 3 + 2] = (Math.random() - 0.5);

      // 8. Result Positions (Results) - Funnel/Stack
      const t = i / COUNT;
      const angle = t * Math.PI * 20;
      const radius = 0.5 + t * 3;
      resultPos[i * 3] = Math.cos(angle) * radius;
      resultPos[i * 3 + 1] = -5 + t * 10;
      resultPos[i * 3 + 2] = Math.sin(angle) * radius;

      // 10. Process (How It Works) - Sequential Loops
      const tProcess = (i / COUNT) * Math.PI * 4; // 2 loops
      const rProcess = 1.5;
      processPos[i * 3] = Math.cos(tProcess) * rProcess + (i/COUNT - 0.5) * 3; // Spiral along X
      processPos[i * 3 + 1] = Math.sin(tProcess) * rProcess;
      processPos[i * 3 + 2] = Math.sin(tProcess * 2) * 0.5;

      // 11. Ecosystem (Features) - House/Structure
      if (i < COUNT * 0.6) {
        // Base
        housePos[i * 3] = (Math.random() - 0.5) * 2.5;
        housePos[i * 3 + 1] = (Math.random() - 0.5) * 2 - 0.5;
        housePos[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
      } else {
        // Roof
        const rRoof = Math.random();
        const yRoof = rRoof * 1.5 + 0.5;
        const widthRoof = (1 - rRoof) * 2.5;
        housePos[i * 3] = (Math.random() - 0.5) * widthRoof;
        housePos[i * 3 + 1] = yRoof;
        housePos[i * 3 + 2] = (Math.random() - 0.5) * widthRoof;
      }

      // 12. Calm (FAQ) - Galaxy
      const arm = i % 3;
      const rGalaxy = Math.random() * 3;
      const thetaGalaxy = rGalaxy * 2 + (arm * Math.PI * 2) / 3;
      const spreadGalaxy = (Math.random() - 0.5) * 0.5;
      
      galaxyPos[i * 3] = rGalaxy * Math.cos(thetaGalaxy) + spreadGalaxy;
      galaxyPos[i * 3 + 1] = (Math.random() - 0.5) * 0.2; // Flat galaxy
      galaxyPos[i * 3 + 2] = rGalaxy * Math.sin(thetaGalaxy) + spreadGalaxy;

      // Initial Colors
      color.setHSL(0.0, 0.8, 0.5);
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    return [pos, cols, spherePos, teamPos, buyerPos, neuralPos, streamPos, gridPos, globePos, chartPos, resultPos, processPos, housePos, galaxyPos];
  }, []);

  const progress = useRef(0);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => trigger.kill();
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    const time = state.clock.getElapsedTime();
    const positionsAttribute = pointsRef.current.geometry.attributes.position;
    const colorsAttribute = pointsRef.current.geometry.attributes.color;
    const p = progress.current;
    
    const mouseX = state.pointer.x * 10;
    const mouseY = state.pointer.y * 10;

    const tempColor = new THREE.Color();
    const currentPositions = positionsAttribute.array as Float32Array;
    
    for (let i = 0; i < COUNT; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      // Retrieve targets
      const sphereX = spherePositions[ix];
      const sphereY = spherePositions[iy];
      const sphereZ = spherePositions[iz];
      
      const neuralX = neuralPositions[ix];
      const neuralY = neuralPositions[iy];
      const neuralZ = neuralPositions[iz];

      const streamX = streamPositions[ix];
      const streamY = streamPositions[iy];
      const streamZ = streamPositions[iz];

      const gridX = gridPositions[ix];
      const gridY = gridPositions[iy];
      const gridZ = gridPositions[iz];

      const globeX = globePositions[ix];
      const globeY = globePositions[iy];
      const globeZ = globePositions[iz];

      const chartX = chartPositions[ix];
      const chartY = chartPositions[iy];
      const chartZ = chartPositions[iz];

      const resultX = resultPositions[ix];
      const resultY = resultPositions[iy];
      const resultZ = resultPositions[iz];

      const processX = processPositions[ix];
      const processY = processPositions[iy];
      const processZ = processPositions[iz];

      const houseX = housePositions[ix];
      const houseY = housePositions[iy];
      const houseZ = housePositions[iz];

      const galaxyX = galaxyPositions[ix];
      const galaxyY = galaxyPositions[iy];
      const galaxyZ = galaxyPositions[iz];

      let targetX, targetY, targetZ;
      
      // --- 12-STAGE STATE MACHINE ---
      const stepSize = 1 / 12;

      if (p < stepSize) {
        // 1. PROBLEM -> SOLUTION
        const speed = 2 + Math.random() * 3;
        const flyT = (Math.sin(time * speed + i) + 1) / 2;
        const chaosX = -6 + flyT * 12;
        const chaosY = (Math.random() - 0.5) * 10;
        const chaosZ = (Math.random() - 0.5) * 5;

        const t = p / stepSize;
        const ease = t * t * (3 - 2 * t);

        targetX = chaosX + (sphereX - chaosX) * ease;
        targetY = chaosY + (sphereY - chaosY) * ease;
        targetZ = chaosZ + (sphereZ - chaosZ) * ease;
        
        tempColor.setHSL(0.0 + (0.6 * ease), 0.8, 0.5);

      } else if (p < stepSize * 2) {
        // 2. SOLUTION -> CAPABILITY (Wave)
        const t = (p - stepSize) / stepSize;
        const wave = Math.sin(time * 3 + sphereY * 2) * 0.5 * t;
        
        targetX = sphereX * (1 + wave);
        targetY = sphereY * (1 + wave);
        targetZ = sphereZ * (1 + wave);
        
        tempColor.setHSL(0.6, 0.8, 0.5 + wave * 0.2);

      } else if (p < stepSize * 3) {
        // 3. CAPABILITY -> INTELLIGENCE (Neural)
        const t = (p - stepSize * 2) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        // Wave state (full) to Neural
        const wave = Math.sin(time * 3 + sphereY * 2) * 0.5;
        const startX = sphereX * (1 + wave);
        const startY = sphereY * (1 + wave);
        const startZ = sphereZ * (1 + wave);

        targetX = startX + (neuralX - startX) * ease;
        targetY = startY + (neuralY - startY) * ease;
        targetZ = startZ + (neuralZ - startZ) * ease;
        
        tempColor.setHSL(0.6 + (0.1 * ease), 0.8, 0.5); // Blue to Purple

      } else if (p < stepSize * 4) {
        // 4. INTELLIGENCE -> INTEGRATION (Stream)
        const t = (p - stepSize * 3) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        targetX = neuralX + (streamX - neuralX) * ease;
        targetY = neuralY + (streamY - neuralY) * ease;
        targetZ = neuralZ + (streamZ - neuralZ) * ease;
        
        // Flow animation in stream
        if (t > 0.5) targetX += Math.sin(time * 5 + i) * 0.5;
        
        tempColor.setHSL(0.7 - (0.2 * ease), 0.8, 0.5); // Purple to Cyan

      } else if (p < stepSize * 5) {
        // 5. INTEGRATION -> SCALE (Grid)
        const t = (p - stepSize * 4) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        targetX = streamX + (gridX - streamX) * ease;
        targetY = streamY + (gridY - streamY) * ease;
        targetZ = streamZ + (gridZ - streamZ) * ease;
        
        tempColor.setHSL(0.5 + (0.1 * ease), 0.8, 0.5); // Cyan to Blue

      } else if (p < stepSize * 6) {
        // 6. SCALE -> GLOBAL (Globe)
        const t = (p - stepSize * 5) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        targetX = gridX + (globeX - gridX) * ease;
        targetY = gridY + (globeY - gridY) * ease;
        targetZ = gridZ + (globeZ - gridZ) * ease;
        
        // Rotate globe
        if (t > 0.5) {
            const rot = time * 0.5;
            const x = targetX;
            const z = targetZ;
            targetX = x * Math.cos(rot) - z * Math.sin(rot);
            targetZ = x * Math.sin(rot) + z * Math.cos(rot);
        }
        
        tempColor.setHSL(0.6, 0.8, 0.5);

      } else if (p < stepSize * 7) {
        // 7. GLOBAL -> ANALYTICS (Chart)
        const t = (p - stepSize * 6) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        targetX = globeX + (chartX - globeX) * ease;
        targetY = globeY + (chartY - globeY) * ease;
        targetZ = globeZ + (chartZ - globeZ) * ease;
        
        tempColor.setHSL(0.6 - (0.3 * ease), 0.8, 0.5); // Blue to Green

      } else if (p < stepSize * 8) {
        // 8. ANALYTICS -> RESULTS (Gold Stack)
        const t = (p - stepSize * 7) / stepSize;
        const ease = t * t * (3 - 2 * t);
        
        targetX = chartX + (resultX - chartX) * ease;
        targetY = chartY + (resultY - chartY) * ease;
        targetZ = chartZ + (resultZ - chartZ) * ease;
        
        tempColor.setHSL(0.3 - (0.2 * ease), 0.8, 0.5 + (0.2 * ease)); // Green to Gold

      } else if (p < stepSize * 9) {
        // 9. RESULTS -> PROCESS (How It Works) - DAWN
        const t = (p - stepSize * 8) / stepSize;
        const ease = t * t * (3 - 2 * t);

        targetX = resultX + (processX - resultX) * ease;
        targetY = resultY + (processY - resultY) * ease;
        targetZ = resultZ + (processZ - resultZ) * ease;

        // Dawn colors: Orange/Gold
        tempColor.setHSL(0.08, 1.0, 0.6); 

      } else if (p < stepSize * 10) {
        // 10. PROCESS -> ECOSYSTEM (Features) - DAY
        const t = (p - stepSize * 9) / stepSize;
        const ease = t * t * (3 - 2 * t);

        targetX = processX + (houseX - processX) * ease;
        targetY = processY + (houseY - processY) * ease;
        targetZ = processZ + (houseZ - processZ) * ease;

        // Day colors: Bright Cyan/White
        tempColor.setHSL(0.55, 0.9, 0.8); 

      } else if (p < stepSize * 11) {
        // 11. ECOSYSTEM -> CALM (FAQ) - TWILIGHT
        const t = (p - stepSize * 10) / stepSize;
        const ease = t * t * (3 - 2 * t);

        targetX = houseX + (galaxyX - houseX) * ease;
        targetY = houseY + (galaxyY - houseY) * ease;
        targetZ = houseZ + (galaxyZ - houseZ) * ease;

        // Rotate galaxy
        if (t > 0.5) {
            const rot = time * 0.2;
            const x = targetX;
            const z = targetZ;
            targetX = x * Math.cos(rot) - z * Math.sin(rot);
            targetZ = x * Math.sin(rot) + z * Math.cos(rot);
        }

        // Twilight colors: Deep Purple/Pink
        tempColor.setHSL(0.8, 0.8, 0.6); 

      } else {
        // 12. CALM -> END
        targetX = galaxyX;
        targetY = galaxyY;
        targetZ = galaxyZ;
        
        const rot = time * 0.2;
        const x = targetX;
        const z = targetZ;
        targetX = x * Math.cos(rot) - z * Math.sin(rot);
        targetZ = x * Math.sin(rot) + z * Math.cos(rot);

        tempColor.setHSL(0.8, 0.8, 0.6);
      }

      // Magnetic Force
      const dx = mouseX - targetX;
      const dy = mouseY - targetY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 4) {
        const force = (4 - dist) / 4;
        targetX += dx * force * 0.5;
        targetY += dy * force * 0.5;
      }

      positionsAttribute.setXYZ(i, targetX, targetY, targetZ);
      colorsAttribute.setXYZ(i, tempColor.r, tempColor.g, tempColor.b);
    }

    positionsAttribute.needsUpdate = true;
    colorsAttribute.needsUpdate = true;
    
    // Global Rotation
    pointsRef.current.rotation.y = time * (0.05 + p * 0.1);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          count={COUNT}
          array={colors}
          itemSize={3}
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
