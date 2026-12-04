"use client";

import React, { useEffect, useRef, useState } from "react";
import { Globe, Pause, Play, RotateCcw } from "lucide-react";
import { portfolioData, type SkillOrbitItem } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function createGeodesicMesh(): { vertices: Point3D[]; edges: [number, number][] } {
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts: Point3D[] = [
    [-1, t, 0],
    [1, t, 0],
    [-1, -t, 0],
    [1, -t, 0],
    [0, -1, t],
    [0, 1, t],
    [0, -1, -t],
    [0, 1, -t],
    [t, 0, -1],
    [t, 0, 1],
    [-t, 0, -1],
    [-t, 0, 1],
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const faces: [number, number, number][] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const vertices = [...rawVerts];
  const midpointCache = new Map<string, number>();

  const getMidpoint = (i1: number, i2: number): number => {
    const key = i1 < i2 ? `${i1}_${i2}` : `${i2}_${i1}`;
    const existing = midpointCache.get(key);
    if (existing !== undefined) return existing;
    const p1 = vertices[i1];
    const p2 = vertices[i2];
    const mx = (p1.x + p2.x) / 2;
    const my = (p1.y + p2.y) / 2;
    const mz = (p1.z + p2.z) / 2;
    const len = Math.hypot(mx, my, mz);
    const idx = vertices.length;
    vertices.push({ x: mx / len, y: my / len, z: mz / len });
    midpointCache.set(key, idx);
    return idx;
  };

  let currentFaces = faces;
  for (let step = 0; step < 2; step++) {
    const nextFaces: [number, number, number][] = [];
    for (const [a, b, c] of currentFaces) {
      const ab = getMidpoint(a, b);
      const bc = getMidpoint(b, c);
      const ca = getMidpoint(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    currentFaces = nextFaces;
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  const addEdge = (u: number, v: number) => {
    const key = u < v ? `${u}_${v}` : `${v}_${u}`;
    if (!edgeSet.has(key)) {
      edgeSet.add(key);
      edges.push([u, v]);
    }
  };

  for (const [a, b, c] of currentFaces) {
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  return { vertices, edges };
}

function fibonacciSpherePoints(count: number): Point3D[] {
  const pts: Point3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * radiusAtY,
      y,
      z: Math.sin(theta) * radiusAtY,
    });
  }
  return pts;
}

function rotatePoint(p: Point3D, rx: number, ry: number): Point3D {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

const GEODESIC = createGeodesicMesh();
const ORBIT_POINTS = fibonacciSpherePoints(portfolioData.skillOrbit.length);

interface SkillsUniverseProps {
  selectedSkill: SkillOrbitItem | null;
  onSelectSkill: (skill: SkillOrbitItem) => void;
}

export function SkillsUniverse({
  selectedSkill,
  onSelectSkill,
}: SkillsUniverseProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rotationRef = useRef({ rx: 0.25, ry: 0.35, vx: 0.0014, vy: 0.0042 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    let rafId = 0;

    const renderFrame = () => {
      const rot = rotationRef.current;
      if (!dragRef.current.active && !pausedRef.current) {
        rot.rx += rot.vx;
        rot.ry += rot.vy;
        rot.vx = rot.vx * 0.96 + 0.0007 * 0.04;
        rot.vy = rot.vy * 0.96 + 0.004 * 0.04;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const dpr = window.devicePixelRatio || 1;
          const size = canvas.clientWidth;
          if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
            canvas.width = size * dpr;
            canvas.height = size * dpr;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, size, size);

          const cx = size / 2;
          const cy = size / 2;
          const sphereRadius = size * 0.37;

          // Rich electric blue + violet inner radial glow
          const grad = ctx.createRadialGradient(
            cx,
            cy,
            sphereRadius * 0.1,
            cx,
            cy,
            sphereRadius * 1.24
          );
          grad.addColorStop(0, "rgba(99, 102, 241, 0.2)");
          grad.addColorStop(0.55, "rgba(59, 130, 246, 0.11)");
          grad.addColorStop(1, "rgba(11, 12, 16, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(cx, cy, sphereRadius * 1.24, 0, Math.PI * 2);
          ctx.fill();

          const projected = GEODESIC.vertices.map((v) => {
            const r = rotatePoint(v, rot.rx, rot.ry);
            return {
              x: cx + r.x * sphereRadius,
              y: cy + r.y * sphereRadius,
              z: r.z,
            };
          });

          ctx.lineWidth = 1;
          for (const [a, b] of GEODESIC.edges) {
            const pa = projected[a];
            const pb = projected[b];
            const depth = (pa.z + pb.z) * 0.5;
            const alpha = Math.max(0.08, Math.min(0.5, 0.22 + depth * 0.22));
            const useViolet = pa.x > cx;
            ctx.strokeStyle = useViolet
              ? `rgba(139, 92, 246, ${alpha.toFixed(3)})`
              : `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.stroke();
          }

          const orbitRadius = size * 0.42;
          ORBIT_POINTS.forEach((pt, idx) => {
            const el = itemRefs.current[idx];
            if (!el) return;
            const r = rotatePoint(pt, rot.rx, rot.ry);
            const depthNorm = (r.z + 1) / 2;
            const perspective = 0.74 + depthNorm * 0.44;
            const px = cx + r.x * orbitRadius;
            const py = cy + r.y * orbitRadius;
            const opacity = 0.24 + depthNorm * 0.76;
            const zIndex = Math.round(depthNorm * 40) + 10;

            el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${perspective.toFixed(3)})`;
            el.style.opacity = opacity.toFixed(3);
            el.style.zIndex = String(zIndex);
          });
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;

    const dRy = dx * 0.0065;
    const dRx = -dy * 0.0065;
    rotationRef.current.ry += dRy;
    rotationRef.current.rx += dRx;
    rotationRef.current.vy = dRy * 0.55;
    rotationRef.current.vx = dRx * 0.55;
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
    setDragging(false);
  };

  const resetOrbit = () => {
    rotationRef.current = { rx: 0.25, ry: 0.35, vx: 0.0014, vy: 0.0042 };
    setPaused(false);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full max-w-[600px] md:max-w-[640px] aspect-square select-none touch-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div className="pointer-events-none absolute inset-12 rounded-full bg-gradient-to-tr from-[#3b82f6]/18 to-[#8b5cf6]/18 blur-3xl" />

        <canvas ref={canvasRef} className="w-full h-full block" />

        {portfolioData.skillOrbit.map((skill, idx) => {
          const isSelected = selectedSkill?.id === skill.id;
          return (
            <button
              key={skill.id}
              type="button"
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              onClick={() => onSelectSkill(skill)}
              onMouseEnter={() => onSelectSkill(skill)}
              className="group absolute top-0 left-0 flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
              style={{ willChange: "transform, opacity" }}
            >
              <div
                className={`p-2 sm:p-2.5 rounded-xl backdrop-blur-sm border transition-all shadow-lg ${
                  isSelected
                    ? "bg-[#1b2136] border-[#60a5fa] shadow-[0_0_20px_rgba(59,130,246,0.55)] scale-110"
                    : "bg-[#12141c]/88 border-white/15 group-hover:border-[#8b5cf6]/70"
                }`}
              >
                <TechIcon
                  iconKey={skill.iconKey}
                  className="w-7 h-7 sm:w-9 sm:h-9"
                />
              </div>
              <span
                className={`font-mono text-[11px] sm:text-xs font-medium whitespace-nowrap drop-shadow transition-colors ${
                  isSelected ? "text-[#93c5fd] font-semibold" : "text-[#e5e7eb]"
                }`}
              >
                {skill.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Controls Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#12141c] border border-[#3b82f6]/35 font-mono text-xs text-[#93c5fd]">
          <Globe className="w-3.5 h-3.5 text-[#a78bfa]" />
          <span>Drag to rotate &bull; Click any skill node</span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 font-mono text-xs text-[#e5e7eb] transition-colors cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="w-3.5 h-3.5 text-emerald-400" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-[#93c5fd]" />
              <span>Pause</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={resetOrbit}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 font-mono text-xs text-[#e5e7eb] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#a78bfa]" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
