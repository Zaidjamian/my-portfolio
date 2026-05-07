"use client";
import {
  Code2, LayoutDashboard, Plug, ShoppingCart, Building2,
  RefreshCw, Wrench, FileCode2, Smartphone, Server, ArrowRight
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const iconMap = {
  Code2, LayoutDashboard, Plug, ShoppingCart, Building2,
  RefreshCw, Wrench, FileCode2, Smartphone, Server,
};

export default function ServicesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <SectionHeader
          tag="Services"
          title="What I"
          highlight="Offer"
          description="End-to-end web development services tailored to drive real business results."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Code2;
            return (
              <div
                key={service.title}
                className="glass-card p-6 rounded-2xl group hover:border-primary/30 transition-all duration-500 cursor-pointer relative overflow-hidden"
                style={{
                  transitionDelay: `${idx * 50}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(24px)",
                  transition: `opacity 0.6s ease ${idx * 60}ms, transform 0.6s ease ${idx * 60}ms, box-shadow 0.3s, border-color 0.3s`,
                }}
              >
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-heading font-medium">
                    Popular
                  </div>
                )}

                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${service.color}15, transparent 70%)`,
                  }}
                />

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${service.color}15`,
                    border: `1px solid ${service.color}25`,
                  }}
                >
                  <Icon size={22} style={{ color: service.color }} />
                </div>

                <h3 className="font-heading font-bold text-white mb-2">{service.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed mb-4">{service.description}</p>

                <div className="flex items-center gap-1 text-xs font-heading font-medium text-white/30 group-hover:text-primary transition-colors">
                  Learn more <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-12 rounded-2xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20" />
          <div className="absolute inset-0 border border-primary/15 rounded-2xl" />
          <div className="relative z-10 p-8 text-center">
            <h3 className="font-heading font-bold text-white text-2xl mb-2">
              Have a project in mind?
            </h3>
            <p className="text-white/50 mb-6 max-w-lg mx-auto">
              Let's talk about how I can help bring your vision to life with clean code and modern design.
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary inline-flex items-center gap-2 px-7 py-3 rounded-xl"
            >
              Start a Project <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
