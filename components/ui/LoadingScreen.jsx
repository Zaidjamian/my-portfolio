"use client";
import { useEffect, useState } from "react";
import { Code2 } from "lucide-react";

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setFadeOut(true), 1800);
    const timer2 = setTimeout(() => setHidden(true), 2300);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`loader-screen flex-col gap-4 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{ transition: "opacity 0.5s ease" }}
    >
      {/* Logo */}
      <div className="relative">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-glow">
          <Code2 size={30} className="text-white" />
        </div>
        {/* Spinning ring */}
        <div className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-primary border-r-secondary animate-spin" />
      </div>

      {/* Name */}
      <div className="text-center">
        <div className="font-heading font-bold text-white text-xl">Zaid Ahmad Khan</div>
        <div className="text-white/30 text-sm font-mono mt-1">Full Stack Laravel Developer</div>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden mt-2">
        <div
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          style={{ animation: "fillBar 1.8s ease-out forwards", "--target-width": "100%" }}
        />
      </div>
    </div>
  );
}
