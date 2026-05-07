"use client";

export default function SectionHeader({ tag, title, highlight, description, center = true }) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {tag && (
        <div className={`${center ? "flex justify-center" : ""} mb-4`}>
          <span className="section-tag">
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            {tag}
          </span>
        </div>
      )}
      <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-4">
        {title}{" "}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className={`text-white/50 text-lg max-w-2xl leading-relaxed ${center ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
