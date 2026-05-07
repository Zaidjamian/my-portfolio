"use client";
import { ExternalLink, Globe, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const categoryColors = {
  Automotive: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
  Business: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
  "E-Commerce": { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/20" },
  "SaaS Platform": { bg: "bg-cyan-500/10", text: "text-cyan-400", border: "border-cyan-500/20" },
  Healthcare: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20" },
};

function ProjectCard({ project, idx, isVisible }) {
  const catStyle = categoryColors[project.category] || categoryColors.Business;

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden group hover:border-primary/30 transition-all duration-500"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease ${idx * 100}ms, transform 0.6s ease ${idx * 100}ms, box-shadow 0.3s, border-color 0.3s`,
      }}
    >
      {/* Screenshot placeholder with gradient */}
      <div className="relative h-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-bg to-secondary/20 flex items-center justify-center">
          {/* Domain display */}
          <div className="text-center">
            <Globe size={32} className="text-white/20 mx-auto mb-2" />
            <div className="font-mono text-sm text-white/40">
              {project.url.replace("https://", "").replace(/\/$/, "")}
            </div>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400 flex items-center justify-center">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-xl text-sm font-heading font-medium hover:bg-white/20 transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <Globe size={14} />
            Visit Live Site
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-primary/80 backdrop-blur-sm text-white text-xs font-heading">
            Featured
          </div>
        )}

        {/* Category badge */}
        <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg ${catStyle.bg} ${catStyle.text} border ${catStyle.border} text-xs font-heading font-medium backdrop-blur-sm`}>
          {project.category}
        </div>
      </div>

      {/* Card content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-heading font-bold text-white group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-primary/50 transition-all flex-shrink-0 ml-2"
          >
            <ExternalLink size={14} />
          </a>
        </div>

        <p className="text-white/45 text-sm leading-relaxed mb-4">{project.description}</p>

        {/* Outcome highlight */}
        <div className="bg-green-500/5 border border-green-500/15 rounded-xl p-3 mb-4">
          <p className="text-green-400 text-xs leading-relaxed">
            <span className="font-heading font-semibold">✓ Outcome: </span>
            {project.outcome}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-lg bg-white/5 border border-white/8 text-white/40 text-xs font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <SectionHeader
          tag="Portfolio"
          title="Featured"
          highlight="Projects"
          description="Real-world solutions delivered for international clients across diverse industries."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              idx={idx}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Note on screenshots */}
        <div className="mt-8 text-center">
          <p className="text-white/25 text-xs font-mono">
            * Live project previews available via the external links above
          </p>
        </div>
      </div>
    </section>
  );
}
