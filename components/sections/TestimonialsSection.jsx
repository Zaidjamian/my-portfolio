"use client";
import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { testimonials } from "@/data";

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "star-filled" : "text-white/20"}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);

  const goTo = (idx) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(idx);
      setIsAnimating(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [current, autoPlay]);

  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom">
        <SectionHeader
          tag="Testimonials"
          title="Client"
          highlight="Reviews"
          description="What my international clients say about working with me."
        />

        {/* Main testimonial */}
        <div className="max-w-3xl mx-auto">
          <div
            className={`glass-card p-8 rounded-2xl transition-all duration-300 relative overflow-hidden ${
              isAnimating ? "opacity-0 scale-98" : "opacity-100 scale-100"
            }`}
          >
            {/* Quote icon */}
            <div className="absolute top-6 right-8 opacity-10">
              <Quote size={64} className="text-primary" />
            </div>

            {/* Rating */}
            <div className="mb-5">
              <StarRating rating={testimonials[current].rating} />
            </div>

            {/* Text */}
            <blockquote className="text-white/75 text-base sm:text-lg leading-relaxed mb-6 font-body italic">
              "{testimonials[current].text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-heading font-bold`}
              >
                {testimonials[current].avatar}
              </div>
              <div>
                <div className="font-heading font-bold text-white">{testimonials[current].name}</div>
                <div className="text-white/40 text-sm">
                  {testimonials[current].role} · {testimonials[current].company}
                </div>
                <div className="text-white/30 text-xs mt-0.5">{testimonials[current].country}</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-primary/50 transition-all"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setAutoPlay(false);
                    goTo(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === current ? "w-8 bg-primary" : "w-1.5 bg-white/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-primary/50 transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* All testimonials grid preview */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-10">
          {testimonials.map((t, idx) => (
            <button
              key={idx}
              onClick={() => {
                setAutoPlay(false);
                goTo(idx);
              }}
              className={`p-3 rounded-xl border transition-all duration-300 text-left ${
                idx === current
                  ? "border-primary/40 bg-primary/10"
                  : "border-white/8 hover:border-white/20 bg-white/2"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-lg bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-heading font-bold mb-2`}
              >
                {t.avatar}
              </div>
              <div className="text-white text-xs font-heading font-semibold leading-tight">{t.name}</div>
              <div className="text-white/30 text-xs mt-0.5">{t.company}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
