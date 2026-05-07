"use client";
import {
  Award, Code2, Smartphone, Search, Zap, Shield,
  Plug, Palette, TrendingUp
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { whyHireMe } from "@/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const iconMap = { Award, Code2, Smartphone, Search, Zap, Shield, Plug, Palette, TrendingUp };

export default function WhyHireMeSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="why" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <SectionHeader
          tag="Why Choose Me"
          title="Why Hire"
          highlight="Me?"
          description="I don't just write code — I build business solutions that deliver measurable results."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {whyHireMe.map((item, idx) => {
            const Icon = iconMap[item.icon] || Code2;
            return (
              <div
                key={item.title}
                className="glass-card p-6 rounded-2xl group hover:border-primary/25 transition-all duration-500 relative overflow-hidden"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
                  transition: `opacity 0.5s ease ${idx * 60}ms, transform 0.5s ease ${idx * 60}ms`,
                }}
              >
                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${item.color}10, transparent 70%)` }}
                />

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                >
                  <Icon size={22} style={{ color: item.color }} />
                </div>

                <h3 className="font-heading font-bold text-white mb-2">{item.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 glass-card p-6 rounded-2xl">
          <div>
            <h4 className="font-heading font-bold text-white text-xl mb-1">
              Ready to build something great?
            </h4>
            <p className="text-white/40 text-sm">
              Let's create a web application that drives real results for your business.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href={`https://wa.me/917827236609?text=Hi%20Zaid%2C%20I%20want%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-heading font-medium hover:bg-green-500/20 transition-all"
            >
              💬 WhatsApp
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary px-5 py-2.5 rounded-xl text-sm"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
