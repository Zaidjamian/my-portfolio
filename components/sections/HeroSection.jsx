"use client";
import { Github, Linkedin, Mail, Download, ExternalLink, ArrowRight, Zap } from "lucide-react";
import TypingAnimation from "@/components/ui/TypingAnimation";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { personalInfo, stats, typingStrings } from "@/data";

export default function HeroSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="blob w-[500px] h-[500px] bg-primary"
          style={{ top: "10%", left: "-10%", animationDelay: "0s" }}
        />
        <div
          className="blob w-[400px] h-[400px] bg-secondary"
          style={{ top: "40%", right: "-5%", animationDelay: "3s" }}
        />
        <div
          className="blob w-[300px] h-[300px] bg-accent"
          style={{ bottom: "10%", left: "30%", animationDelay: "6s" }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-heading font-medium">
                Available for Freelance Projects
              </span>
            </div>

            {/* Main heading */}
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-4">
              Hi, I'm{" "}
              <span className="gradient-text">Zaid Ahmad</span>
              <br />
              <span className="text-white/90">Khan</span>
            </h1>

            {/* Typing animation */}
            <div className="font-heading text-xl sm:text-2xl text-white/70 mb-6 h-8">
              <TypingAnimation strings={typingStrings} />
            </div>

            {/* Description */}
            <p className="text-white/50 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => scrollTo("#contact")}
                className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
              >
                <Zap size={16} />
                Hire Me
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => scrollTo("#projects")}
                className="btn-secondary flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
              >
                <ExternalLink size={16} />
                View Projects
              </button>
              <a
                href={personalInfo.resume}
                download
                className="btn-secondary flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
              >
                <Download size={16} />
                Resume
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <span className="text-white/30 text-sm font-heading">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
                aria-label="GitHub"
              >
                <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                  <Github size={16} />
                </div>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
                aria-label="LinkedIn"
              >
                <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-secondary/50 group-hover:bg-secondary/10 transition-all">
                  <Linkedin size={16} />
                </div>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
                aria-label="Email"
              >
                <div className="w-9 h-9 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-accent/50 group-hover:bg-accent/10 transition-all">
                  <Mail size={16} />
                </div>
              </a>
            </div>
          </div>

          {/* Right Content — Code Card */}
          <div className="relative">
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 z-20 glass-card px-3 py-2 rounded-xl border border-green-500/20 bg-green-500/5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-heading">Open to Work</span>
              </div>
            </div>

            {/* Main glassmorphism card */}
            <div className="glass-card p-6 rounded-2xl animate-float">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="font-mono text-xs text-white/30 ml-2">developer.php</span>
              </div>

              {/* Code content */}
              <div className="font-mono text-sm space-y-1.5">
                <div>
                  <span className="text-purple-400">class</span>{" "}
                  <span className="text-cyan-300">ZaidAhmadKhan</span>{" "}
                  <span className="text-white/40">{"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-blue-400">public</span>{" "}
                  <span className="text-white/70">$skills</span>
                  <span className="text-white/40"> = [</span>
                </div>
                {["'Laravel'", "'PHP'", "'React.js'", "'MySQL'", "'REST APIs'"].map((s, i) => (
                  <div key={i} className="pl-8 text-green-300">
                    {s}
                    <span className="text-white/40">,</span>
                  </div>
                ))}
                <div className="pl-4 text-white/40">];</div>
                <div className="pl-4 mt-2">
                  <span className="text-blue-400">public</span>{" "}
                  <span className="text-yellow-300">$experience</span>
                  <span className="text-white/40"> = </span>
                  <span className="text-orange-300">'2+ years'</span>
                  <span className="text-white/40">;</span>
                </div>
                <div className="pl-4">
                  <span className="text-blue-400">public</span>{" "}
                  <span className="text-yellow-300">$status</span>
                  <span className="text-white/40"> = </span>
                  <span className="text-green-400">'available'</span>
                  <span className="text-white/40">;</span>
                </div>
                <div className="text-white/40">{"}"}</div>
              </div>
            </div>

            {/* Tech stack pills - floating */}
            <div className="absolute -bottom-5 left-4 flex gap-2">
              {["Laravel", "React", "MySQL"].map((tech) => (
                <div
                  key={tech}
                  className="px-3 py-1.5 rounded-xl border border-white/10 bg-[rgba(11,17,32,0.9)] backdrop-blur-xl text-xs font-mono text-white/60"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-5 rounded-2xl text-center hover:border-primary/30 transition-all duration-300"
            >
              <div className="font-heading font-bold text-3xl gradient-text mb-1">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/40 text-sm font-body">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-slow">
        <span className="text-white/20 text-xs font-heading tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-white/15 flex items-start justify-center pt-1.5">
          <div className="w-1 h-1.5 rounded-full bg-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
}
