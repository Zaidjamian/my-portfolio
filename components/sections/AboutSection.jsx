"use client";
import { CheckCircle2, Briefcase, MapPin, Calendar } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { about, timeline, stats } from "@/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <SectionHeader
          tag="About Me"
          title="Passionate Developer"
          highlight="With Purpose"
          description="Building meaningful web experiences that solve real business problems."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Bio */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Avatar placeholder card */}
            <div className="glass-card p-6 rounded-2xl mb-6">
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-heading font-bold text-2xl flex-shrink-0">
                  Z
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-xl">Zaid Ahmad Khan</h3>
                  <p className="text-primary text-sm font-medium mt-0.5">Full Stack Laravel Developer</p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="flex items-center gap-1 text-white/40 text-xs">
                      <MapPin size={12} />
                      India
                    </span>
                    <span className="flex items-center gap-1 text-white/40 text-xs">
                      <Calendar size={12} />
                      2+ Years Exp.
                    </span>
                    <span className="flex items-center gap-1 text-green-400 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed mb-6">{about.bio}</p>

            {/* Current role */}
            <div className="glass-card p-4 rounded-xl mb-6 flex items-start gap-3 border border-secondary/15">
              <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Briefcase size={14} className="text-secondary" />
              </div>
              <div>
                <p className="text-white/70 text-sm">{about.experience}</p>
              </div>
            </div>

            {/* Core strengths */}
            <div>
              <h4 className="font-heading font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                Core Strengths
              </h4>
              <div className="space-y-2">
                {about.strengths.map((strength) => (
                  <div key={strength} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                    <span className="text-white/70 text-sm">{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-white/40 text-sm mt-6 italic border-l-2 border-primary/30 pl-4">
              {about.goal}
            </p>
          </div>

          {/* Right — Timeline + Stats */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-5 rounded-2xl text-center hover:border-primary/20 transition-all"
                >
                  <div className="font-heading font-bold text-2xl gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/40 text-xs mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div>
              <h4 className="font-heading font-semibold text-white mb-6 text-sm uppercase tracking-wider">
                Journey
              </h4>
              <div className="relative">
                {/* Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 timeline-line rounded-full" />

                <div className="space-y-6">
                  {timeline.map((item, idx) => (
                    <div key={idx} className="flex gap-6 relative">
                      {/* Dot */}
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0 z-10 shadow-glow-primary">
                        <div className="w-2 h-2 rounded-full bg-white" />
                      </div>
                      {/* Content */}
                      <div className="glass-card p-4 rounded-xl flex-1">
                        <div className="font-mono text-xs text-primary mb-1">{item.year}</div>
                        <div className="font-heading font-semibold text-white text-sm">{item.role}</div>
                        <div className="text-secondary text-xs mb-2">{item.company}</div>
                        <p className="text-white/40 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
