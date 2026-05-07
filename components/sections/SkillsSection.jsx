"use client";
import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { skills, skillCategories } from "@/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function SkillCard({ skill, isVisible, delay }) {
  return (
    <div
      className="glass-card p-5 rounded-2xl hover:border-primary/30 transition-all duration-500 group"
      style={{
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms, box-shadow 0.3s, border-color 0.3s`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{skill.icon}</span>
          <div>
            <div className="font-heading font-semibold text-white text-sm">{skill.name}</div>
            <div className="text-white/30 text-xs">{skill.category}</div>
          </div>
        </div>
        <div className="font-mono text-xs text-primary font-medium">{skill.level}%</div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
            transitionDelay: `${delay + 300}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { ref, isVisible } = useScrollReveal();

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <SectionHeader
          tag="Technical Skills"
          title="What I Work"
          highlight="With"
          description="A battle-tested stack covering backend, frontend, databases, and DevOps."
        />

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-heading font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-glow-primary"
                  : "border border-white/10 text-white/50 hover:text-white hover:border-primary/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((skill, idx) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              isVisible={isVisible}
              delay={idx * 50}
            />
          ))}
        </div>

        {/* Bottom highlight */}
        <div className="mt-12 glass-card p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-heading font-bold text-white">Always Learning</h4>
            <p className="text-white/40 text-sm mt-1">
              Currently deepening expertise in React.js ecosystem and cloud deployments.
            </p>
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            {["Next.js 15", "Docker", "Redis", "Inertia.js"].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl border border-secondary/20 bg-secondary/5 text-secondary text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
