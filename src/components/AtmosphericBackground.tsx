import React, { useEffect, useRef, useState } from "react";
import { NavigationTab } from "../types";

interface AtmosphericBackgroundProps {
  activeTab: NavigationTab;
  systemState?: "idle" | "processing" | "approval" | "success" | "error";
  pendingApprovalsCount?: number;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  baseOpacity: number;
  opacity: number;
  speedY: number;
  speedX: number;
  pulseSpeed: number;
  pulsePhase: number;
  color: string;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export const AtmosphericBackground: React.FC<AtmosphericBackgroundProps> = ({
  activeTab,
  systemState = "idle",
  pendingApprovalsCount = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -500, y: -500 });
  const [smoothCursor, setSmoothCursor] = useState({ x: -500, y: -500 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check touch and reduced motion
  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setIsTouchDevice(true);
    }
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const handleMouseMove = (e: MouseEvent) => {
      if (!isTouchDevice) {
        setCursorPos({ x: e.clientX, y: e.clientY });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isTouchDevice]);

  // Smooth lerp for cursor glow
  useEffect(() => {
    if (isTouchDevice || prefersReducedMotion) return;
    let animId: number;
    const updateSmoothCursor = () => {
      setSmoothCursor((prev) => ({
        x: prev.x + (cursorPos.x - prev.x) * 0.08,
        y: prev.y + (cursorPos.y - prev.y) * 0.08,
      }));
      animId = requestAnimationFrame(updateSmoothCursor);
    };
    animId = requestAnimationFrame(updateSmoothCursor);
    return () => cancelAnimationFrame(animId);
  }, [cursorPos, isTouchDevice, prefersReducedMotion]);

  // Particle System in HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Particle Palette
    const colors = [
      "rgba(255, 255, 255, ",  // Specular White
      "rgba(99, 102, 241, ",   // Electric Indigo
      "rgba(6, 182, 212, ",    // Liquid Cyan
      "rgba(168, 85, 247, ",   // Deep Violet
    ];

    const particleCount = isTouchDevice ? 12 : prefersReducedMotion ? 10 : 32;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.8 + 0.6,
        baseOpacity: Math.random() * 0.35 + 0.1,
        opacity: Math.random() * 0.35 + 0.1,
        speedY: -(Math.random() * 0.25 + 0.05),
        speedX: (Math.random() - 0.5) * 0.15,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Neural Nodes
    const nodeCount = isTouchDevice ? 6 : 14;
    const nodes: NodePoint[] = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Sparse Neural Network Lines
      if (!prefersReducedMotion) {
        ctx.lineWidth = 0.5;
        for (let i = 0; i < nodes.length; i++) {
          const n1 = nodes[i];
          n1.x += n1.vx;
          n1.y += n1.vy;

          if (n1.x < 0 || n1.x > width) n1.vx *= -1;
          if (n1.y < 0 || n1.y > height) n1.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const n2 = nodes[j];
            const dx = n2.x - n1.x;
            const dy = n2.y - n1.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 220) {
              const alpha = (1 - dist / 220) * 0.08;
              ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
              ctx.beginPath();
              ctx.moveTo(n1.x, n1.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.stroke();
            }
          }
        }
      }

      // 2. Draw Floating Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.y += p.speedY;
          p.x += p.speedX;
          p.pulsePhase += p.pulseSpeed;
          p.opacity = p.baseOpacity + Math.sin(p.pulsePhase) * 0.15;

          // Wrap around canvas edges
          if (p.y < -10) p.y = height + 10;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${Math.max(0, p.opacity).toFixed(2)})`;
        ctx.shadowColor = p.color + "0.8)";
        ctx.shadowBlur = p.radius * 3;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [isTouchDevice, prefersReducedMotion]);

  // Determine Page Specific Atmosphere Overlay Classes
  const getPageAtmosphere = () => {
    switch (activeTab) {
      case "dashboard":
        return {
          topGlow: "from-indigo-600/15 via-cyan-600/10 to-transparent",
          bottomGlow: "from-purple-900/15 via-blue-900/10 to-transparent",
          gridOpacity: "opacity-25",
        };
      case "workflows":
      case "builder":
      case "workflow-detail":
        return {
          topGlow: "from-blue-600/15 via-indigo-600/10 to-transparent",
          bottomGlow: "from-cyan-900/15 via-indigo-900/10 to-transparent",
          gridOpacity: "opacity-30",
        };
      case "agents":
        return {
          topGlow: "from-purple-600/15 via-pink-600/10 to-transparent",
          bottomGlow: "from-indigo-900/15 via-purple-900/10 to-transparent",
          gridOpacity: "opacity-25",
        };
      case "approvals":
        return {
          topGlow: "from-amber-500/15 via-orange-600/10 to-transparent",
          bottomGlow: "from-indigo-900/12 via-purple-900/10 to-transparent",
          gridOpacity: "opacity-25",
        };
      case "activity":
        return {
          topGlow: "from-cyan-600/15 via-blue-700/10 to-transparent",
          bottomGlow: "from-indigo-900/12 via-slate-900/10 to-transparent",
          gridOpacity: "opacity-30",
        };
      case "analytics":
        return {
          topGlow: "from-emerald-600/15 via-teal-700/10 to-transparent",
          bottomGlow: "from-cyan-900/12 via-indigo-900/10 to-transparent",
          gridOpacity: "opacity-30",
        };
      default:
        return {
          topGlow: "from-indigo-600/12 via-purple-600/08 to-transparent",
          bottomGlow: "from-blue-900/10 via-slate-900/08 to-transparent",
          gridOpacity: "opacity-20",
        };
    }
  };

  const pageAtmo = getPageAtmosphere();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#030305]">
      {/* 1. Base Layer Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#08080d] via-[#030305] to-[#000000]" />

      {/* 2. Technical Grid Overlay with Radial Fade */}
      <div
        className={`absolute inset-0 bg-grid-lines transition-opacity duration-700 ${pageAtmo.gridOpacity}`}
        style={{
          maskImage:
            "radial-gradient(circle at 50% 35%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 35%, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)",
        }}
      />
      <div
        className="absolute inset-0 bg-grid-dots opacity-20"
        style={{
          maskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 75%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 75%)",
        }}
      />

      {/* 3. Animated Aurora Atmosphere Fields */}
      <div className="absolute inset-0">
        {/* Top-Left Terracotta Ambient Glow */}
        <div
          className={`absolute -top-40 -left-40 w-[750px] h-[750px] rounded-full bg-gradient-to-br ${pageAtmo.topGlow} blur-[160px] opacity-80 ${
            prefersReducedMotion ? "" : "animate-aurora-slow"
          }`}
        />

        {/* Top-Right Soft Amber Glow */}
        <div
          className={`absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-gradient-to-bl from-amber-600/16 via-orange-800/10 to-transparent blur-[160px] opacity-80 ${
            prefersReducedMotion ? "" : "animate-aurora-reverse"
          }`}
        />

        {/* Center Subtle Cocoa Field */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-amber-900/10 blur-[180px]" />

        {/* Bottom-Right Burnt Orange Glow */}
        <div
          className={`absolute -bottom-40 -right-40 w-[800px] h-[800px] rounded-full bg-gradient-to-tl ${pageAtmo.bottomGlow} blur-[170px] opacity-80 ${
            prefersReducedMotion ? "" : "animate-aurora-slow"
          }`}
        />

        {/* Bottom-Left Soft Peach/Coral Glow */}
        <div className="absolute -bottom-32 -left-32 w-[650px] h-[650px] rounded-full bg-orange-800/10 blur-[150px]" />
      </div>

      {/* 4. Dynamic System State Overlays */}
      {systemState === "processing" && (
        <div className="absolute inset-0 bg-amber-500/08 animate-pulse transition-opacity duration-500 blur-3xl pointer-events-none" />
      )}

      {(systemState === "approval" || pendingApprovalsCount > 0) && (
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-500/12 rounded-full blur-[160px] transition-opacity duration-700 pointer-events-none" />
      )}

      {systemState === "success" && (
        <div className="absolute inset-0 bg-emerald-600/08 animate-pulse transition-opacity duration-500 blur-3xl pointer-events-none" />
      )}

      {systemState === "error" && (
        <div className="absolute inset-0 bg-red-700/10 transition-opacity duration-500 blur-3xl pointer-events-none" />
      )}

      {/* 5. Sparse AI Particle System Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* 6. Mouse Follower Soft Ambient Radial Glow */}
      {!isTouchDevice && !prefersReducedMotion && (
        <div
          className="fixed w-[600px] h-[600px] -ml-[300px] -mt-[300px] rounded-full pointer-events-none transition-opacity duration-500 opacity-60"
          style={{
            background:
              "radial-gradient(circle at center, rgba(217, 119, 6, 0.08) 0%, rgba(245, 158, 11, 0.04) 45%, transparent 70%)",
            transform: `translate3d(${smoothCursor.x}px, ${smoothCursor.y}px, 0)`,
          }}
        />
      )}
    </div>
  );
};
