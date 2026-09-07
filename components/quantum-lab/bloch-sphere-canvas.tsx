"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "@/hooks";
import { RotateCw, Sparkles } from "lucide-react";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function BlochSphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Quantum State Angles: theta (polar [0, pi]), phi (azimuthal [0, 2pi])
  // |psi> = cos(theta/2)|0> + e^(i*phi)*sin(theta/2)|1>
  const [theta, setTheta] = useState<number>(Math.PI / 4);
  const [phi, setPhi] = useState<number>(Math.PI / 3);

  // Camera angles (Euler)
  const cameraRot = useRef<{ rotX: number; rotY: number }>({
    rotX: 0.35,
    rotY: -0.55,
  });
  const isDragging = useRef<boolean>(false);
  const lastMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Probability wave cloud particles
  const particles = useRef<Array<{ theta: number; phi: number; r: number; speed: number; phase: number }>>([]);

  useEffect(() => {
    // Generate 70 orbital probability particles
    const pts = [];
    for (let i = 0; i < 70; i++) {
      pts.push({
        theta: Math.random() * Math.PI,
        phi: Math.random() * Math.PI * 2,
        r: 1 + (Math.random() - 0.5) * 0.12,
        speed: 0.005 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
      });
    }
    particles.current = pts;
  }, []);

  // Preset quantum states
  const setPresetState = (t: number, p: number) => {
    setTheta(t);
    setPhi(p);
  };

  // 3D projection helper
  const project = useCallback(
    (p: Point3D, cx: number, cy: number, radius: number): { x: number; y: number; z: number } => {
      const { rotX, rotY } = cameraRot.current;

      // Rotate around Y axis
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = p.x * cosY + p.z * sinY;
      const y1 = p.y;
      const z1 = -p.x * sinY + p.z * cosY;

      // Rotate around X axis
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const x2 = x1;
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;

      // Perspective projection
      const distance = 3.2;
      const fov = 1 / (distance - z2);

      return {
        x: cx + x2 * radius * fov * 2.2,
        y: cy - y2 * radius * fov * 2.2,
        z: z2,
      };
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const render = () => {
      // Auto-drift if not dragging and not reduced motion
      if (!isDragging.current && !prefersReduced) {
        cameraRot.current.rotY += 0.002;
      }

      // Resize canvas to client dimensions
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const sphereRadius = Math.min(width, height) * 0.38;

      // 1. Draw subtle background radial aura
      const radialGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, sphereRadius * 1.5);
      radialGlow.addColorStop(0, "rgba(6, 182, 212, 0.08)");
      radialGlow.addColorStop(0.6, "rgba(6, 182, 212, 0.02)");
      radialGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, sphereRadius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Sphere Great Circles (Equator and Meridian)
      const drawRing = (getPoint: (angle: number) => Point3D, color: string, lineWidth = 1) => {
        ctx.beginPath();
        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const pt = project(getPoint(a), cx, cy, sphereRadius);
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      // Equator (XY plane, Z=0)
      drawRing((a) => ({ x: Math.cos(a), y: Math.sin(a), z: 0 }), "rgba(255, 255, 255, 0.12)");

      // Meridian 1 (XZ plane, Y=0)
      drawRing((a) => ({ x: Math.cos(a), y: 0, z: Math.sin(a) }), "rgba(255, 255, 255, 0.08)");

      // Meridian 2 (YZ plane, X=0)
      drawRing((a) => ({ x: 0, y: Math.cos(a), z: Math.sin(a) }), "rgba(255, 255, 255, 0.08)");

      // 3. Coordinate Axes: Z (Vertical: |0> to |1>), X (Horizontal), Y (Depth)
      const drawAxis = (p1: Point3D, p2: Point3D, labelPos: Point3D, label: string) => {
        const pt1 = project(p1, cx, cy, sphereRadius);
        const pt2 = project(p2, cx, cy, sphereRadius);
        ctx.beginPath();
        ctx.moveTo(pt1.x, pt1.y);
        ctx.lineTo(pt2.x, pt2.y);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const lpt = project(labelPos, cx, cy, sphereRadius);
        ctx.font = "10px monospace";
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, lpt.x, lpt.y);
      };

      // Z-axis (|0> up, |1> down)
      drawAxis({ x: 0, y: -1.25, z: 0 }, { x: 0, y: 1.25, z: 0 }, { x: 0, y: 1.4, z: 0 }, "|0⟩");
      const ptBottom = project({ x: 0, y: -1.4, z: 0 }, cx, cy, sphereRadius);
      ctx.fillText("|1⟩", ptBottom.x, ptBottom.y);

      // X-axis (|+> and |->)
      drawAxis({ x: -1.2, y: 0, z: 0 }, { x: 1.2, y: 0, z: 0 }, { x: 1.35, y: 0, z: 0 }, "|+⟩");

      // Y-axis
      drawAxis({ x: 0, y: 0, z: -1.2 }, { x: 0, y: 0, z: 1.2 }, { x: 0, y: 0, z: 1.35 }, "|+i⟩");

      // 4. Quantum Wavefunction Probability Cloud
      particles.current.forEach((p) => {
        p.phi += p.speed;
        const px = Math.sin(p.theta) * Math.cos(p.phi) * p.r;
        const py = Math.cos(p.theta) * p.r;
        const pz = Math.sin(p.theta) * Math.sin(p.phi) * p.r;
        const pt = project({ x: px, y: py, z: pz }, cx, cy, sphereRadius);

        const alpha = Math.max(0.08, (pt.z + 1) * 0.25);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${alpha})`;
        ctx.fill();
      });

      // 5. Current State Vector |psi>
      // In physics coordinate convention:
      // z_bloch = cos(theta) -> mapped to y in screen coords
      // x_bloch = sin(theta)*cos(phi) -> mapped to x
      // y_bloch = sin(theta)*sin(phi) -> mapped to z
      const stateX = Math.sin(theta) * Math.cos(phi);
      const stateY = Math.cos(theta);
      const stateZ = Math.sin(theta) * Math.sin(phi);

      const origin = project({ x: 0, y: 0, z: 0 }, cx, cy, sphereRadius);
      const stateTip = project({ x: stateX, y: stateY, z: stateZ }, cx, cy, sphereRadius);

      // Vector line
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(stateTip.x, stateTip.y);
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // State tip glow & dot
      ctx.beginPath();
      ctx.arc(stateTip.x, stateTip.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#06b6d4";
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Label |psi>
      ctx.font = "bold 12px monospace";
      ctx.fillStyle = "#22d3ee";
      ctx.fillText("|ψ⟩", stateTip.x + 12, stateTip.y - 8);

      ctx.restore();
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [project, theta, phi, prefersReduced]);

  // Mouse drag handlers for 3D camera rotation
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    cameraRot.current.rotY += dx * 0.008;
    cameraRot.current.rotX = Math.max(-1.2, Math.min(1.2, cameraRot.current.rotX + dy * 0.008));
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // State calculations
  const prob0 = Math.round(Math.pow(Math.cos(theta / 2), 2) * 100);
  const prob1 = 100 - prob0;

  return (
    <div className="relative w-full rounded-2xl border border-cyan-500/20 bg-black/60 p-6 sm:p-8 backdrop-blur-md overflow-hidden flex flex-col items-center">
      {/* Visual Header */}
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="font-heading text-sm sm:text-base font-medium text-white tracking-tight">
              Interactive 3D Bloch Sphere & Quantum State
            </h3>
            <p className="text-[11px] font-mono text-white/50">
              |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩ • Drag canvas to rotate coordinate axes
            </p>
          </div>
        </div>

        {/* Rotation indicator */}
        <div className="flex items-center gap-1 text-[10px] font-mono text-cyan-400/80 uppercase">
          <RotateCw size={11} className="animate-spin" style={{ animationDuration: "8s" }} />
          <span>3D Inertial Orbit</span>
        </div>
      </div>

      {/* 3D Canvas Area */}
      <div
        className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[360px] my-4 cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Interactive State Controls & Measurements */}
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-white/[0.08] items-center">
        {/* Preset Gate / State Buttons */}
        <div className="md:col-span-7 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider mr-2">
            Target States:
          </span>
          <button
            type="button"
            onClick={() => setPresetState(0, 0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              theta === 0
                ? "bg-cyan-400 text-black font-semibold shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "bg-white/[0.04] text-white/70 hover:text-white border border-white/[0.08]"
            }`}
          >
            |0⟩ Ground
          </button>
          <button
            type="button"
            onClick={() => setPresetState(Math.PI, 0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              theta === Math.PI
                ? "bg-cyan-400 text-black font-semibold shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "bg-white/[0.04] text-white/70 hover:text-white border border-white/[0.08]"
            }`}
          >
            |1⟩ Excited
          </button>
          <button
            type="button"
            onClick={() => setPresetState(Math.PI / 2, 0)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              theta === Math.PI / 2 && phi === 0
                ? "bg-cyan-400 text-black font-semibold shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "bg-white/[0.04] text-white/70 hover:text-white border border-white/[0.08]"
            }`}
          >
            |+⟩ Superposition
          </button>
          <button
            type="button"
            onClick={() => setPresetState(Math.PI / 2, Math.PI)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              theta === Math.PI / 2 && phi === Math.PI
                ? "bg-cyan-400 text-black font-semibold shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                : "bg-white/[0.04] text-white/70 hover:text-white border border-white/[0.08]"
            }`}
          >
            |-⟩ Phase Flip
          </button>
          <button
            type="button"
            onClick={() => setPresetState(Math.PI / 4, Math.PI / 3)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-mono bg-white/[0.03] text-white/50 hover:text-white border border-white/[0.06]"
          >
            Arbitrary State
          </button>
        </div>

        {/* Probability Amplitudes Display */}
        <div className="md:col-span-5 flex flex-col gap-2 bg-black/40 rounded-xl p-3 border border-white/[0.06]">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-white/50">P(|0⟩) = |cos(θ/2)|²</span>
            <span className="text-cyan-300 font-medium">{prob0}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-cyan-400 transition-all duration-300"
              style={{ width: `${prob0}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs font-mono mt-1">
            <span className="text-white/50">P(|1⟩) = |sin(θ/2)|²</span>
            <span className="text-purple-300 font-medium">{prob1}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-purple-400 transition-all duration-300"
              style={{ width: `${prob1}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
