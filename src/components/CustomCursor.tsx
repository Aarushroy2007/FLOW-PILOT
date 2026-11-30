import React, { useEffect, useState } from "react";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Check if device supports touch to disable custom cursor on touchscreens
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest(
          "button, a, input, textarea, select, [role='button'], .cursor-pointer, .react-flow__node"
        );
        setIsHovered(!!isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible]);

  // Smooth fluid spring physics loop for trailing aura
  useEffect(() => {
    if (isTouch) return;
    let animId: number;
    const follow = () => {
      setTrailingPos((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15,
      }));
      animId = requestAnimationFrame(follow);
    };
    animId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animId);
  }, [position, isTouch]);

  if (isTouch || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden select-none">
      {/* Soft Ambient Radial Glass Halo Follower */}
      <div
        className={`fixed rounded-full pointer-events-none transition-all duration-300 ease-out border backdrop-blur-[2px] ${
          isHovered
            ? "w-12 h-12 -ml-6 -mt-6 bg-purple-500/15 border-purple-300/50 shadow-[0_0_25px_rgba(192,132,252,0.35)] scale-110"
            : "w-8 h-8 -ml-4 -mt-4 bg-indigo-500/10 border-indigo-300/30 shadow-[0_0_15px_rgba(129,140,248,0.2)]"
        } ${isClicked ? "scale-75 bg-rose-500/20 border-rose-300/60" : ""}`}
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`,
        }}
      />

      {/* Precision Glowing Tip Core */}
      <div
        className={`fixed rounded-full pointer-events-none transition-transform duration-75 ${
          isHovered
            ? "w-2.5 h-2.5 -ml-1.25 -mt-1.25 bg-gradient-to-r from-cyan-300 via-purple-300 to-rose-300 shadow-[0_0_10px_rgba(232,121,249,0.9)] scale-125"
            : "w-1.5 h-1.5 -ml-0.75 -mt-0.75 bg-gradient-to-r from-indigo-200 to-purple-200 shadow-[0_0_6px_rgba(168,85,247,0.8)]"
        } ${isClicked ? "scale-150 bg-rose-300" : ""}`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      />
    </div>
  );
};
